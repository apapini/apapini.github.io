# Andrea Papini

This is the complete static site for [apapini.github.io](https://apapini.github.io/).

## Preview and publish

1. Extract the ZIP and open `index.html` in a browser. The site works without a build step.
2. Open the [upload page for the main branch](https://github.com/apapini/apapini.github.io/upload/main). Drag all the extracted files and the two folders, `assets` and `fonts`, into the repository root. Keep the folder structure intact. The homepage belongs at `/index.html`.
3. Review the files and commit the update. Keep any unrelated repository files and settings in place.
4. After the Pages deployment finishes, visit [apapini.github.io](https://apapini.github.io/) and refresh. Check a homepage link, the portrait and the CV download. If you see the old design, force a reload.

## Edit the site

| File | Contents |
| --- | --- |
| `index.html` | Profile card, affiliations, contact and navigation |
| `about.html` | Biography, OTODDLE project and news |
| `research.html` | Papers, code links, theses and the earlier preprint |
| `teaching.html` | Courses, course pages and teaching roles |
| `supervision.html` | Student projects, both project briefs and supervision enquiries |
| `cv.html` | Academic appointments, CV sections, PDF download and print view |
| `style.css` | Homepage layout, base colours and shared rules |
| `typography.css` | Type sizes, font weights, final light and dark colours and print styles |
| `fonts/` | EB Garamond, Source Sans 3 and both font licences |
| `arrows.css`, `arrows.js` | Homepage arrows, gold star trail and click timing |
| `academic-pages.css` | Layout for all five interior pages |
| `Andrea-Papini-CV.pdf` | Downloadable CV linked from the CV page |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Browser and home screen icons |
| `details.js` | Opens deep-linked sections and expands the complete document for printing |
| `assets/` | Portrait, hover animation, four illustrations and two project PDFs |

To add a paper, copy a list item in the appropriate section of `research.html` and update its title, authors, venue and links. To change the homepage portrait, replace `assets/andrea-papini.jpg` and update its image description in `index.html`.

Hover over the portrait, focus it with Tab, or press and hold on a touchscreen to play `assets/portrait-hover.webp`. Moving away, releasing the touch or pressing Escape restores the photo. When reduced motion is enabled, the photo stays still and navigation is immediate.

On a phone, the five menu arrows are always visible. On a desktop, hover or focus a link to see its arrow. Clicking, tapping or pressing Enter starts a single 380 ms turn and then opens the linked page. To change the timing, edit `duration` in `arrows.js`.

To change the email address, update the `mailto:` links in `index.html`, `about.html`, `supervision.html` and `cv.html`. The envelope icon uses the current theme's link color.

When changing the CV, update both the HTML and the downloadable PDF. The three papers highlighted on the research page also appear in the full publication list. When adding papers, check the totals next to each heading.

The first letter of Andrea uses two embedded versions of the favicon in `index.html`. The real letter remains in the heading for search, copying, printing and high contrast mode. The homepage portrait and animation use the same frame.

Keep `sitemap.xml` and the existing Google verification file at the top level. The four icons below the portrait appear below the office address on phones. Their links have accessible names and tooltips in the HTML.

## Previous Google Sites page

The old site is separate from GitHub Pages. After the new site is live, the following notice can replace the old biography and contact details on Google Sites.

> My academic website has moved to [apapini.github.io](https://apapini.github.io/). You’ll find my current research, publications, teaching and contact details there.

## Credits

The content and original media come from [Andrea Papini’s Google Site](https://sites.google.com/view/apapini/home). The layout and palette follow [Ivan Di Liberti’s academic site](https://diliberti.github.io/).
