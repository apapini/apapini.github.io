# Andrea Papini

This is the complete static site for [apapini.github.io](https://apapini.github.io/).

## Preview and publish

Open `index.html` in the extracted folder to preview the site. No build step is needed.

Upload the contents of the extracted folder to the root of `main` in [apapini/apapini.github.io](https://github.com/apapini/apapini.github.io/upload/main). Keep `index.html` at the root beside the `assets` folder. Commit the changes to publish through the existing GitHub Pages configuration.

## Edit the site

| File | Contents |
| --- | --- |
| `index.html` | Profile card, affiliations, contact and navigation |
| `about.html` | Biography, OTODDLE project and news |
| `research.html` | Papers, code links, theses and the earlier preprint |
| `teaching.html` | Courses, course pages and teaching roles |
| `supervision.html` | Student projects, both project briefs and supervision enquiries |
| `cv.html` | Academic appointments, CV sections, PDF download and print view |
| `style.css` | Homepage, shared typography, light and dark colors |
| `academic-pages.css` | Layout for all five interior pages |
| `Andrea-Papini-CV.pdf` | Downloadable CV linked from the CV page |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Browser and home screen icons |
| `details.js` | Opens deep-linked sections and expands the complete document for printing |
| `assets/` | Portrait, hover animation, four illustrations and two project PDFs |

To add a paper, copy a list item in the appropriate section of `research.html` and update its title, authors, venue and links. To change the homepage portrait, replace `assets/andrea-papini.jpg` and update its image description in `index.html`.

Hover over the portrait, focus it with Tab, or press and hold on a touchscreen to play `assets/dahliabunni.gif`. Moving away, releasing the touch or pressing Escape restores the photo.

To change the email address, update the `mailto:` links in `index.html`, `about.html`, `supervision.html` and `cv.html`. The envelope icon uses the current theme's link color.

When changing the CV, update both the HTML and the downloadable PDF. The three papers highlighted on the research page also appear in the full publication list. When adding papers, check the totals next to each heading.

The first letter of Andrea uses two embedded versions of the favicon in `index.html`. The real letter remains in the heading for search, copying, printing and high contrast mode. The homepage portrait and animation use the same frame.

Keep `sitemap.xml` and the existing Google verification file at the top level. The four links below the desktop portrait appear with text labels on phones.

The content and original media come from [Andrea Papini’s Google Site](https://sites.google.com/view/apapini/home). The layout and palette follow [Ivan Di Liberti’s academic site](https://diliberti.github.io/).
