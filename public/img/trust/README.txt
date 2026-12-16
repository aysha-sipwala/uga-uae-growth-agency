Trusted-by logos (Ticket 16)

No logo files are in this folder yet. The strip on the page is already wired
for them: each slot is an <img> pointing at the file name below, and shows the
slot's text label instead while the file is missing (no broken-image icon).
Drop the official file in with exactly this name and it appears; nothing else
needs editing.

  google-partner.svg        alt "Google Partner"
  meta-certified.svg        alt "Meta Certified"
  hubspot-platinum.svg      alt "HubSpot Platinum"
  clutch-5-rating.svg       alt "Clutch 5.0 rating"
  trustpilot-verified.svg   alt "Trustpilot verified"

If the client only has a PNG for one, change that slot's src (.svg to .png) in
all four copies of the list in public/index.html. Do not convert or redraw a
file to make it fit.

What the files should be
- The official badge or logo from the programme's own account (Google Partners,
  Meta Business Partners, HubSpot Partner Directory, Clutch, Trustpilot), at its
  own colours, unmodified. Do not draw, trace, recolour, crop or restyle one.
- Only a badge the client is entitled to show (a current partnership,
  certification or rating).
- Any aspect ratio is fine. The slot is fixed at 144px wide by 36px high and the
  image is scaled down to fit inside it (at most 32px high, never stretched, never
  cropped). Wide badges therefore shrink to fit 144px: a very wide wordmark will
  look small, so ask for a horizontal version if one exists.
- SVG is preferred (sharp at any size). For PNG, supply at least 2x: 288px wide
  or 64px high.
- Colour treatment: none applied by the site. Tell the designer if the five badges
  together look too busy; do not recolour them.

When a file is in place
- Delete that slot's data-placeholder attribute (copy 1 only) in public/index.html
  and tick its row in PLACEHOLDERS.md.
