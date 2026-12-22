import { describe, expect, it } from "vitest";

import {
  buildQuoteMessage,
  buildWhatsappUrl,
  emptyQuote,
  validateQuote,
  type QuoteValues,
} from "@/lib/quote";

const labels = {
  greeting: "Bună ziua! Aș dori o ofertă.",
  name: "Nume",
  phone: "Telefon",
  service: "Serviciu",
  propertyType: "Tipul proprietății",
  surface: "Suprafața",
  location: "Locația",
  preferredDate: "Data preferată",
  message: "Mesaj",
};

const valid: QuoteValues = {
  name: "Ana Popescu",
  phone: "0712 345 678",
  service: "residential",
  propertyType: "apartment",
  surface: "",
  location: "",
  preferredDate: "",
  message: "",
};

describe("quote request", () => {
  it("never produces a WhatsApp link when no number is configured", () => {
    expect(buildWhatsappUrl("", "hello")).toBeNull();
    expect(buildWhatsappUrl("TBD", "hello")).toBeNull();
  });

  it("opens a chat with the configured number and the prepared message", () => {
    expect(buildWhatsappUrl("+40 753 801 067", "Bună ziua & salut")).toBe(
      "https://wa.me/40753801067?text=Bun%C4%83%20ziua%20%26%20salut",
    );
  });

  it("puts every submitted detail in the message and leaves out empty optional ones", () => {
    const display = { service: "Curățenie rezidențială", propertyType: "Apartament" };
    const short = buildQuoteMessage(valid, labels, display);
    expect(short).toContain("Nume: Ana Popescu");
    expect(short).toContain("Telefon: 0712 345 678");
    expect(short).toContain("Serviciu: Curățenie rezidențială");
    expect(short).toContain("Tipul proprietății: Apartament");
    expect(short).not.toContain("Suprafața");
    expect(short).not.toContain("Locația:");
    expect(short).not.toContain("Data preferată:");
    expect(short).not.toContain("Mesaj:");

    const full = buildQuoteMessage(
      {
        ...valid,
        surface: "80",
        location: "București",
        preferredDate: "2027-05-15",
        message: "După renovare",
      },
      labels,
      display,
    );
    expect(full).toContain("Suprafața: 80 m²");
    expect(full).toContain("Locația: București");
    expect(full).toContain("Data preferată: 2027-05-15");
    expect(full).toContain("Mesaj: După renovare");
  });

  it("lists the chosen focus areas, and omits the line when there are none", () => {
    const display = { service: "Curățenie generală", propertyType: "Casă" };
    const withLabel = { ...labels, focus: "Atenție la" };
    expect(
      buildQuoteMessage(valid, withLabel, { ...display, focus: ["Baie", "Geamuri"] }),
    ).toContain("Atenție la: Baie, Geamuri");
    expect(buildQuoteMessage(valid, withLabel, { ...display, focus: [] })).not.toContain(
      "Atenție la",
    );
  });

  it("requires only name, phone, service and property type", () => {
    const result = validateQuote(emptyQuote);
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toEqual({
      name: "required",
      phone: "required",
      service: "required",
      propertyType: "required",
    });
  });

  it("rejects a phone number that is not a phone number and a non-numeric surface", () => {
    const result = validateQuote({ ...valid, phone: "abc123", surface: "mare" });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toEqual({ phone: "invalidPhone", surface: "invalidSurface" });
  });

  it("rejects an impossible preferred calendar date", () => {
    const result = validateQuote({ ...valid, preferredDate: "2027-02-30" });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toEqual({ preferredDate: "invalidDate" });
  });

  it("accepts a complete request with the optional fields empty", () => {
    expect(validateQuote(valid)).toEqual({ ok: true, values: valid });
  });
});
