import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ContactForm } from "@/routes/contact";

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
});
