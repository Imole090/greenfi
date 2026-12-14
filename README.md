# Greenfil Services Limited — Website

A responsive, five-page static website based on the supplied Greenfil desktop design PDFs and the existing homepage starter.

## Pages
- `index.html` — Home
- `about.html` — About Greenfil
- `services.html` — Products and services
- `projects.html` — Selected projects
- `enquiry.html` — Enquiry form and office information

## Run locally
1. Extract this folder.
2. Open the folder in VS Code.
3. Install/use the VS Code **Live Server** extension, then right-click `index.html` → **Open with Live Server**.

No build step or package installation is required. You can deploy the folder directly to Vercel or Netlify as a static site. For Vercel, choose **Other** as the framework preset and leave the build command empty; set the output directory to `.`.

## Functional details
- Responsive navigation with mobile menu.
- All five pages linked through shared navigation and footer.
- Product section anchor links.
- Enquiry form validation and WhatsApp message handoff (the visitor reviews and sends the message in WhatsApp).
- Click-to-call, email and WhatsApp links.
- FAQ accordion on the homepage.

## Contact and enquiry behaviour
- The supplied phone number (`09075802522`), email, office addresses and company details are treated as client-confirmed.
- Every page includes a **Chat on WhatsApp** link that opens a direct conversation with `09075802522`.
- The enquiry form opens that same WhatsApp conversation with the visitor's completed form details pre-filled. The visitor reviews the message and taps **Send** in WhatsApp; the owner can then reply in the chat.
- The enquiry form does not silently send messages or store submissions on a website server.
- The enquiry page includes a map-style visual and a Google Maps search link; it is not a live embedded map.

## Technical
Plain HTML, CSS and JavaScript. No external runtime dependencies. Google Fonts are loaded online; system fallbacks are provided.


## Recent corrections
- Added a visible Home link to the primary navigation on every page.
- Updated the Household Biogas section to use the household biodigester diagram as its primary visual.
- Updated the homepage hero to rotate through supplied Greenfil project photographs with a soft crossfade every five seconds.


## Responsive layout behaviour
- Desktop layout is used above 900px.
- Tablet layout adjustments apply from 681px through 900px, including adjusted content widths, navigation spacing, columns and image sizing.
- Mobile layout adjustments apply at 680px and below, including the mobile menu, single-column content sections, mobile hero composition, compact grids and full-width form controls.
- The layout uses fluid containers and responsive image sizing to avoid relying on a scaled-down desktop canvas.

The site has been checked for archive integrity, the presence of all five pages and JavaScript syntax. Final visual acceptance should still be checked on real desktop, tablet and phone screens after deployment.
