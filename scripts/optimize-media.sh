#!/usr/bin/env bash
# Generate web-optimized video copies + representative poster frames from the
# original media in source-media/videos. Originals are never modified or deleted
# and stay OUTSIDE public/ so they are never copied into dist/ (some are over
# 25 MiB, which breaks the Freebuff Sites upload limit).
# Outputs go to public/videos-optimized/ and public/images/posters/ and are
# regenerated on every build (locally and in GitHub Actions), so they are
# git-ignored rather than committed.
set -euo pipefail
cd "$(dirname "$0")/.."

if ! command -v ffmpeg >/dev/null 2>&1; then
  # GitHub Actions runners may not ship ffmpeg; install it there.
  if command -v apt-get >/dev/null 2>&1; then
    echo "ffmpeg not found, installing via apt-get..."
    sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg
  fi
fi
command -v ffmpeg >/dev/null 2>&1 || { echo "ffmpeg is required to optimize media" >&2; exit 1; }

mkdir -p public/videos-optimized public/images/posters

# Album media is kept as base64 text (source-media/b64/*.b64) because the
# publishing route is text-only; decode to real media before the build.
mkdir -p public/images/album public/videos/album
for f in source-media/b64/*.b64; do
  [ -e "$f" ] || continue
  name="$(basename "$f" .b64)"
  case "$name" in
    *.mp4) base64 -d "$f" > "public/videos/album/$name" ;;
    *) base64 -d "$f" > "public/images/album/$name" ;;
  esac
done

# Optimized WebP copies of the gallery / album photos. Originals stay as they
# are; the site loads these smaller versions instead.
WEBP_DIR="public/images/webp"
mkdir -p "$WEBP_DIR"

# webp <input> <output.webp> <max-width> <quality>
webp() {
  local input="$1" output="$2" width="$3" quality="$4"
  [ -f "$input" ] || { echo "skip (missing): $input"; return 0; }
  if [ -f "$output" ] && [ "$output" -nt "$input" ] && [ "${FORCE_MEDIA:-}" != "1" ]; then
    echo "skip (up to date): $output"
    return 0
  fi
  echo "webp: $input -> $output"
  # -frames:v 1 keeps still images from being written as animated WebP.
  ffmpeg -v error -y -i "$input" -frames:v 1 \
    -vf "scale='min($width,iw)':-2" \
    -c:v libwebp -quality "$quality" -compression_level 6 "$output.tmp.webp"
  mv "$output.tmp.webp" "$output"
}

for name in \
  album/album-signal-ajman album/album-signal-teleprompter album/album-switcher-desk \
  album/album-libya-evs album/album-evs-replay album/album-teleprompter-studio \
  album/album-fibre-rack album/album-ob-evs album/album-stage-screen \
  gallery-event-1 gallery-event-2 gallery-on-air gallery-control-room gallery-evs-operator \
  gallery-evs-equipment gallery-stadium gallery-ob-van gallery-server-room \
  gallery-control-station gallery-falcon-event gallery-headset-selfie gallery-evs-remote \
  attached-photo-1 attached-photo-2 attached-photo-3 attached-photo-4 attached-photo-5 \
  certificate-mansour badge-zayed-festival; do
  for ext in jpg jpeg png; do
    case "$name" in
      album/*) input="public/images/$name.$ext" ;;
      *) input="source-media/images/$name.$ext" ;;
    esac
    [ -f "$input" ] || continue
    webp "$input" "$WEBP_DIR/$(basename "$name").webp" 800 76
    break
  done
done

# Social preview images (JPEG) for the static landing pages. Social crawlers
# handle JPEG more reliably than WebP, so these stay small JPEGs instead of
# the multi-megabyte originals in source-media/images.
OG_DIR="public/images/og"
mkdir -p "$OG_DIR"

# og <input> <output.jpg>
og() {
  local input="$1" output="$2"
  [ -f "$input" ] || { echo "skip (missing): $input"; return 0; }
  if [ -f "$output" ] && [ "$output" -nt "$input" ] && [ "${FORCE_MEDIA:-}" != "1" ]; then
    echo "skip (up to date): $output"
    return 0
  fi
  echo "og: $input -> $output"
  ffmpeg -v error -y -i "$input" -frames:v 1 \
    -vf "scale='min(1200,iw)':-2" -q:v 4 "$output.tmp.jpg"
  mv "$output.tmp.jpg" "$output"
}

for og in gallery-control-room gallery-evs-equipment gallery-stadium gallery-server-room; do
  for ext in jpg jpeg png; do
    input="source-media/images/$og.$ext"
    [ -f "$input" ] || continue
    og "$input" "$OG_DIR/$og.jpg"
    break
  done
done

# encode <input> <output> <scale-filter> <maxrate> <audio: keep|strip>
encode() {
  local input="$1" output="$2" scale="$3" maxrate="$4" audio="$5"
  if [ -f "$output" ] && [ "$output" -nt "$input" ] && [ "${FORCE_MEDIA:-}" != "1" ]; then
    echo "skip (up to date): $output"
    return
  fi
  echo "encode: $input -> $output"
  local audio_args=(-c:a aac -b:a 96k -ac 2)
  [ "$audio" = "strip" ] && audio_args=(-an)
  # -movflags +faststart puts the moov atom first so playback starts
  # immediately instead of after downloading the whole file.
  ffmpeg -v error -y -i "$input" \
    -vf "$scale,fps=30" \
    -c:v libx264 -profile:v high -pix_fmt yuv420p -preset veryfast \
    -crf 27 -maxrate "$maxrate" -bufsize "$maxrate" \
    "${audio_args[@]}" -movflags +faststart "$output.tmp.mp4"
  mv "$output.tmp.mp4" "$output"
}

# poster <input> <output.jpg> <timestamp-seconds> <width>
poster() {
  local input="$1" output="$2" at="$3" width="$4"
  if [ -f "$output" ] && [ "$output" -nt "$input" ] && [ "${FORCE_MEDIA:-}" != "1" ]; then
    echo "skip (up to date): $output"
    return
  fi
  echo "poster: $input @ ${at}s -> $output"
  ffmpeg -v error -y -ss "$at" -i "$input" -frames:v 1 \
    -vf "scale=${width}:-2" -q:v 4 "$output"
}

PORTRAIT="scale='min(720,iw)':-2"
LANDSCAPE="scale='min(1280,iw)':-2"

# Hero background: landscape, always muted -> strip audio, cap bitrate.
encode source-media/videos/hero-bg.mp4 public/videos-optimized/hero-bg.mp4 "$LANDSCAPE" 1800k strip
poster source-media/videos/hero-bg.mp4 public/images/posters/hero-bg.jpg 3 1280

# Showreel clips: portrait phone footage, keep sound for the dialog player.
# Poster timestamps are chosen per clip for a representative, non-black frame
# (attached-video-1 starts on a black frame; 20260517_122626 opens on a
# selfie before panning to the control room, and carries rotation metadata
# that ffmpeg bakes into the optimized copy).
for clip in showreel-2 showreel-3 showreel-4 showreel-5 showreel-6 attached-video-1 20260517_122626; do
  encode "source-media/videos/${clip}.mp4" "public/videos-optimized/${clip}.mp4" "$PORTRAIT" 2200k keep
done
poster source-media/videos/showreel-2.mp4       public/images/posters/showreel-2.jpg       2  540
poster source-media/videos/showreel-3.mp4       public/images/posters/showreel-3.jpg       2  540
poster source-media/videos/showreel-4.mp4       public/images/posters/showreel-4.jpg       2  540
poster source-media/videos/showreel-5.mp4       public/images/posters/showreel-5.jpg       2  540
poster source-media/videos/showreel-6.mp4       public/images/posters/showreel-6.jpg       6  540
poster source-media/videos/attached-video-1.mp4 public/images/posters/attached-video-1.jpg 2  540
poster source-media/videos/20260517_122626.mp4  public/images/posters/20260517_122626.jpg  7  540

echo "media optimization done:"
du -sh public/videos-optimized public/images/posters public/images/webp public/images/og
