# Replace sample homes with Ashbury Court

## What changes
- The 5 sample homes are removed. Two real listings take their place, both at Ashbury Court, Ikate Lekki:
  - 4-bedroom duplex, Ashbury Court, Ikate Lekki
  - 2-bedroom duplex, Ashbury Court, Ikate Lekki
- Details for each: type Duplex, 2 bathrooms, parking available, features "24hrs power supply", "24hrs internet", "Security".
- Availability: each listing shows a "For sale & rent" label in place of the current Available / Under offer badge.
- Photos: the 5 uploaded estate photos become each listing's gallery (same set for both, until unit-specific photos arrive).
- Videos: the 3 uploaded walkthrough clips are added to each property page under the gallery as a "Video tour" section.
- A short description is written from the photos (white modern terraced duplexes in a gated, paved close) — flagged for you to replace.
- Area filter on the listings page becomes "Ikate Lekki"; map pin sits on Ikate, Lekki.
- Landing slideshow: the photo slides switch to the two Ashbury Court listings; the brand video stays first.

## Missing details (placeholders until you send them)
- Size in m² is not given: the size shown is hidden rather than invented.
- Number of parking spaces: shown as "Parking available".

## Technical details
- src/data/properties.ts: replace array; make `size` optional and `parking` a string; replace `available: boolean` with `availability: ("sale"|"rent")[]`; add `videos: string[]`.
- Upload photos/videos with lovable-assets to src/assets/asbury/*.asset.json.
- Update PropertyBits (Specs, AvailableBadge), properties.$id.tsx (features grid, video section), properties.index.tsx (area list, "Available now" toggle -> sale/rent filter), showcase.ts.
- Old sample images in src/assets left unused for the hero/developments only; unused property images deleted.
- Tests: keep no-price test; add test that every listing has at least one photo; update showcase test.
