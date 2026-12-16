Trusted-by logos (Ticket 16)

No logo files are in this folder yet. Each item in the strip is a chip (a fixed
176px by 36px box with a thin border) showing a plain tick icon and the name. The
chip already holds an <img> pointing at the file name below. Drop the official
file in with exactly this name and it replaces the icon and name by itself;
nothing else needs editing. Until then the chip keeps its icon and name (no
broken-image icon).

  google-partner.svg        alt "Google Partner"
  meta-certified.svg        alt "Meta Certified"
  hubspot-platinum.svg      alt "HubSpot Platinum"
  clutch-5-rating.svg       alt "Clutch 5.0 rating"
  trustpilot-verified.svg   alt "Trustpilot verified"

If the client only has a PNG for one, change that chip's src (.svg to .png) in
all four copies of the list in public/index.html. Do not convert or redraw a
file to make it fit.

What the files should be
- The official badge or logo from the programme's own account (Google Partners,
  Meta Business Partners, HubSpot Partner Directory, Clutch, Trustpilot), at its
  own colours, unmodified. Do not draw, trace, recolour, crop or restyle one.
- Only a badge the client is entitled to show (a current partnership,
  certification or rating).
- Any aspect ratio is fine. The logo is scaled down to fit inside the chip: at
  most 24px high and about 147px wide (never stretched, never cropped). A wide
  wordmark therefore shrinks to fit the width, so ask for a horizontal version
  if one exists. A square badge will be 24px by 24px.
- SVG is preferred (sharp at any size). For PNG, supply at least 2x: 48px high.
- The chip border stays around the logo. Colour treatment: none applied by the
  site. Tell the designer if the five badges together look too busy; do not
  recolour them.

When a file is in place
- Delete that chip's data-placeholder attribute (copy 1 only) in
  public/index.html and tick its row in PLACEHOLDERS.md.
