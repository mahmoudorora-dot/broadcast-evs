#!/usr/bin/env bash
# Generate web-optimized video copies + representative poster frames from the
# original media in public/videos. Originals are never modified or deleted;
# outputs go to public/videos-optimized/ and public/images/posters/ and are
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

# Album media is committed as base64 text (public/media-b64/*.b64) because the
# publishing route is text-only; decode to real media before the build.
mkdir -p public/images/album public/videos/album
for f in public/media-b64/*.b64; do
  [ -e "$f" ] || continue
  name="$(basename "$f" .b64)"
  case "$name" in
    *.mp4) base64 -d "$f" > "public/videos/album/$name" ;;
    *) base64 -d "$f" > "public/images/album/$name" ;;
  esac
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
encode public/videos/hero-bg.mp4 public/videos-optimized/hero-bg.mp4 "$LANDSCAPE" 1800k strip
poster public/videos/hero-bg.mp4 public/images/posters/hero-bg.jpg 3 1280

# Showreel clips: portrait phone footage, keep sound for the dialog player.
# Poster timestamps are chosen per clip for a representative, non-black frame
# (attached-video-1 starts on a black frame; 20260517_122626 opens on a
# selfie before panning to the control room, and carries rotation metadata
# that ffmpeg bakes into the optimized copy).
for clip in showreel-2 showreel-3 showreel-4 showreel-5 showreel-6 attached-video-1 20260517_122626; do
  encode "public/videos/${clip}.mp4" "public/videos-optimized/${clip}.mp4" "$PORTRAIT" 2200k keep
done
poster public/videos/showreel-2.mp4       public/images/posters/showreel-2.jpg       2  540
poster public/videos/showreel-3.mp4       public/images/posters/showreel-3.jpg       2  540
poster public/videos/showreel-4.mp4       public/images/posters/showreel-4.jpg       2  540
poster public/videos/showreel-5.mp4       public/images/posters/showreel-5.jpg       2  540
poster public/videos/showreel-6.mp4       public/images/posters/showreel-6.jpg       6  540
poster public/videos/attached-video-1.mp4 public/images/posters/attached-video-1.jpg 2  540
poster public/videos/20260517_122626.mp4  public/images/posters/20260517_122626.jpg  7  540

echo "media optimization done:"
du -sh public/videos-optimized public/images/posters
