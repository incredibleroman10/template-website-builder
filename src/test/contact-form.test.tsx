import { fireEvent, render, screen } from "@testing-library/react";
import { toast } from "sonner";
import { describe, expect, it, vi } from "vitest";

import { ContactForm } from "@/routes/contact";

function form() {
  const el = screen.getByLabelText("Name").closest("form");
  if (!el) throw new Error("contact form element not found");
  return el;
}

// The date picker only belongs to a viewing request, so it must stay hidden
// while the form is in the default "Enquiries" mode.
describe("Contact form", () => {
  it("shows the preferred date only when a viewing is requested", () => {
    render(<ContactForm />);

    expect(screen.getByRole("heading", { name: "Contact form" })).toBeTruthy();
    expect(screen.getByRole("option", { name: "Enquiries" })).toBeTruthy();
    expect(screen.getByRole("option", { name: "Request a viewing" })).toBeTruthy();
    expect(screen.queryByLabelText("Preferred date")).toBeNull();

    fireEvent.change(screen.getByRole("combobox"), { target: { value: "viewing" } });
    expect(screen.getByLabelText("Preferred date")).toBeTruthy();

    fireEvent.change(screen.getByRole("combobox"), { target: { value: "enquiry" } });
    expect(screen.queryByLabelText("Preferred date")).toBeNull();
  });

  it("asks for an email address in its own field", () => {
    render(<ContactForm />);

    const email = screen.getByLabelText("Email");
    expect(email.getAttribute("type")).toBe("email");
    expect(email.hasAttribute("required")).toBe(true);
  });

  it("refuses to send until the human check is ticked", () => {
    render(<ContactForm />);

    const human = screen.getByLabelText("Verify I am human");
    expect((human as HTMLInputElement).checked).toBe(false);

    const error = vi.spyOn(toast, "error").mockImplementation(() => 0);
    const success = vi.spyOn(toast, "success").mockImplementation(() => 0);

    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Temitope Shobayo" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "temitope@example.com" } });
    fireEvent.change(screen.getByLabelText("Phone"), { target: { value: "08012345678" } });
    fireEvent.submit(form());

    expect(error).toHaveBeenCalledTimes(1);
    expect(success).not.toHaveBeenCalled();

    fireEvent.click(human);
    fireEvent.submit(form());

    expect(success).toHaveBeenCalledTimes(1);
    expect(error).toHaveBeenCalledTimes(1);

    error.mockRestore();
    success.mockRestore();
  });
});
