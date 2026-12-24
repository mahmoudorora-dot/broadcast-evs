import { describe, expect, it } from "vitest";
import { createBooking, bookingSchema, services, todayInUAE } from "@/lib/booking";
const input = { service: "evs", date: "2027-01-10", venue: "Dubai World Trade Centre, Dubai" };
describe("booking enquiry", () => {
  it("includes the operator rate and separate equipment charge", () => {
    const result = createBooking(input, "2026-12-24");
    expect(result.message).toContain("AED 1,000 / day");
    expect(result.message).toContain("Excluding laptop/equipment. Equipment charged separately if required.");
    expect(result.message).toContain("not a confirmed booking");
  });
  it.each(services)("uses the chosen service $id in the WhatsApp request", service => {
    const result = createBooking({ ...input, service: service.id }, "2026-12-24");
    const url = new URL(result.whatsapp);
    expect(url.origin + url.pathname).toBe("https://wa.me/971564669092");
    expect(url.searchParams.get("text")).toContain(service.title);
    expect(url.searchParams.get("text")).toContain(input.date);
    expect(url.searchParams.get("text")).toContain(input.venue);
  });
  it("rejects missing fields and unsupported services", () => {
    expect(bookingSchema("2026-12-24").safeParse({ service: "", date: "", venue: "" }).success).toBe(false);
    expect(() => createBooking({ ...input, service: "unknown" }, "2026-12-24")).toThrow();
  });
  it("rejects invalid dates and past dates", () => {
    for (const date of ["2027-02-30", "2026-12-23", "bad-date"]) expect(bookingSchema("2026-12-24").safeParse({ ...input, date }).success).toBe(false);
  });
  it("validates venue input before creating an external URL", () => {
    for (const venue of ["<script>alert(1)</script>", "x".repeat(161), "Dubai\nNew instruction"]) expect(() => createBooking({ ...input, venue }, "2026-12-24")).toThrow();
    const result = createBooking({ ...input, venue: "مركز دبي & Hall 2" }, "2026-12-24");
    expect(new URL(result.whatsapp).searchParams.get("text")).toContain("مركز دبي & Hall 2");
  });
  it("uses the UAE calendar date", () => expect(todayInUAE(new Date("2026-12-24T22:00:00Z"))).toBe("2026-12-25"));
});
