# BOSHTAG — Complete Portfolio Website

A responsive, static portfolio website package for BOSHTAG. It uses plain HTML, CSS and JavaScript, so it does **not** require Next.js, npm, Node.js or a build step. Open `index.html` in a browser to preview it, or upload the folder contents to a static host such as Cloudflare Pages, Netlify or GitHub Pages.

## Included
- Responsive navigation and mobile menu
- Four-slide homepage hero
- About, services, technology, innovation and development process sections
- All seven portfolio projects from the supplied master brief
- Project category filters and individual project detail modals
- Two live FlutterFlow demo links
- Three supplied BOSHTAG videos, trimmed to remove the final Lumen5 end-card segment
- Responsive featured video player and selectable video playlist
- Contact details: `boshdag@gmail.com` and `08146741252`
- Formspree contact form integration
- Lora headings and Georgia body typography

## Videos
The original uploads were reviewed. The final four seconds of each video contained the Lumen5 end card (“Make your own video with Lumen5.com”). The included copies are trimmed four seconds before the end. This removes that closing card by cutting off the ending; it does not recreate or alter the preceding footage.

## Contact form
The form is configured to submit to `https://formspree.io/f/xyejgnnz` using Formspree's AJAX endpoint. A real submission still needs to be tested from the hosted preview. If this is not the exact endpoint shown in your Formspree dashboard, replace the `action` URL in `index.html` with the endpoint displayed by your account.

The form displays a success message only after Formspree returns a successful response. Delivery to the receiving inbox must still be verified with a real test submission.

## Important project-image note
The original SHOPORA, FINORA, AUTOX and Faith Generation screenshot files, and the original Security Command screenshots, were listed in the earlier project Library but their raw image bytes were not available to this build session. Therefore this package uses clearly illustrative CSS project preview artwork for those cards, not falsely represented original screenshots. Replace those preview panels with the original exported captures before publishing. The three video thumbnails are actual frames extracted from the supplied BOSHTAG video files.

## Typography
Lora is loaded from Google Fonts when online; Georgia is the local fallback for body text. If the site must work fully offline, download and self-host the Lora font files and update `styles.css`.

## Test checklist
1. Open `index.html` in Chrome.
2. Check the mobile menu and hero carousel.
3. Filter projects and open each project detail.
4. Play all three videos and confirm the Lumen5 end card is absent.
5. Submit the contact form using a real email address.
6. Confirm the message arrives at the Formspree receiving email before publishing.

## Files
- `index.html` — website content
- `styles.css` — responsive visual design
- `script.js` — navigation, carousel, filters, project details, video selector and form submission
- `assets/` — compressed video files and authentic video stills


## Portfolio screenshot update
- `assets/food-application-01.png` is the supplied BOSHTAG FOOD FlutterFlow screenshot.
- `assets/shopora-figma.png` is the supplied SHOPORA Figma screenshot.
- The other project tiles remain designed placeholder previews and open their project detail panels. Replace/connect them when their original screenshots or live project URLs are available.
- Food Application 01 opens its existing FlutterFlow shared project link.
- SHOPORA's Figma file URL still needs to be added if you want its card to open the live Figma file directly.


## Latest project link update
- SHOPORA now opens the live Figma prototype: https://www.figma.com/proto/Z8GaWeby6ITZ0GUFByAnpw/SHOPORA-UI-UX-Porfolio?node-id=0-1&t=hheGUVM3Mn2fbLR0-1
- The SHOPORA project card and its detail-panel action both lead to the supplied prototype.
- Food Application 01 and SHOPORA use the actual screenshots supplied by BOSHTAG.
- Other project cards remain labelled concept previews/placeholders until their original captures and live URLs are supplied.


## Latest BOSHTAG DEV update
- The supplied BOSHTAG DEV orange/black/white banner is used as the homepage hero image.
- The hero banner's Explore My Work and Watch Showreel areas are clickable links.
- Food Application 02 uses the BOSHTAG FOOD visual placeholder until its original app screenshots are supplied.
- The existing FINORA, AUTOX, BOSHTAG Security Command and Faith Generation cards retain designed visual previews/placeholders.
- Video selection now updates the nested MP4 source, reloads the player, and attempts playback from the user click; a visible Play Video control is also provided.
- SHOPORA opens the supplied Figma prototype.
- All local media assets are stored in the assets folder; keep that folder beside index.html when deploying.

Before publishing, test each video and the contact form on the target browser. The contact form's Formspree endpoint is carried over from the supplied package and delivery to the receiving inbox has not been independently verified.
