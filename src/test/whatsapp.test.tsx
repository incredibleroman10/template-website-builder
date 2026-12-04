import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER, whatsappUrl } from "@/lib/contact";

describe("Floating WhatsApp button", () => {
  it("opens the Ashglow WhatsApp chat with a prefilled message", () => {
    render(<WhatsAppButton />);

    const link = screen.getByRole("link", { name: /whatsapp/i });

    expect(link).toHaveAttribute(
      "href",
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    );
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });

  it("opens the exact chat link the business gave", () => {
    render(<WhatsAppButton />);

    expect(screen.getByRole("link", { name: /whatsapp/i })).toHaveAttribute(
      "href",
      "https://wa.me/2348131039477?text=I%20would%20like%20to%20know%20more%20about%20one%20of%20your%20listings",
    );
  });

  it("keeps the number in wa.me format: digits only, 8 to 15 long", () => {
    expect(WHATSAPP_NUMBER).toMatch(/^\d{8,15}$/);
  });

  it("encodes a custom message into the chat link", () => {
    expect(whatsappUrl("Hi there & thanks")).toBe(
      `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20there%20%26%20thanks`,
    );
  });
});
