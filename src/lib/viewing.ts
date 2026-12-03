export const VIEWING_REQUEST_EVENT = "ashglow:request-viewing";

/**
 * Tells a contact form that is already open to switch to "Request a viewing".
 * Clicking the navbar button from that same address is not a navigation, so the
 * button announces the request instead.
 */
export function announceViewingRequest() {
  window.dispatchEvent(new Event(VIEWING_REQUEST_EVENT));
}
