Trusted-by logos (Ticket 16)

No logo files are in this folder yet. The strip on the page shows each name as a
text label until the client supplies the official files. Expected names:

  google-partner.svg        alt "Google Partner"
  meta-certified.svg        alt "Meta Certified"
  hubspot-platinum.svg      alt "HubSpot Platinum"
  clutch-5-rating.svg       alt "Clutch 5.0 rating"
  trustpilot-verified.svg   alt "Trustpilot verified"

(.png is fine if no SVG exists; use the same base name.)

Rules
- Use the official badge file from the partner, at its own colours. Do not draw,
  trace, recolour or restyle one.
- Only add a badge the client is entitled to show (a current partnership,
  certification or rating).
- Display height is 36px (2.25rem). Set width and height attributes on the img.
- Swap the label for the img in all four copies of the list in public/index.html
  (the three after the first are aria-hidden). Alt text equals the current label.
