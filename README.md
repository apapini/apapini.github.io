# Andrea Papini

This is a static academic website. Open `index.html` in a browser to preview it locally. You can edit the HTML and CSS directly.

## Publish on GitHub Pages

1. For a personal site, create a public repository named `YOUR-USERNAME.github.io`, replacing `YOUR-USERNAME` with your GitHub username. An existing Pages repository also works.
2. Extract the ZIP. Upload the **contents** to the root of your repository on the `main` branch. The repository should show `index.html`, `style.css`, and the `assets` folder at the same level. Commit the files.
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, and click **Save**.
4. When GitHub finishes publishing, use **Visit site** in the Pages settings. A personal site uses `https://YOUR-USERNAME.github.io/`. For a project repository, the address includes the repository name.

The pages use relative links so either address works. There are no packages to install. [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Edit the site

| File | Contents |
| --- | --- |
| `index.html` | Profile card, affiliations, contact and navigation |
| `about.html` | Biography, OTODDLE project and news |
| `research.html` | Papers, code links, theses and the earlier preprint |
| `teaching.html` | Courses, course pages and teaching roles |
| `supervision.html` | Student projects, both project briefs and supervision enquiries |
| `cv.html` | Full CV, with a print view that expands all sections |
| `style.css` | Shared layout, typography, and light and dark colors |
| `details.js` | Opens deep-linked sections and expands the complete document for printing |
| `assets/` | Portrait, hover animation, four illustrations and two project PDFs |

To add a paper, copy a list item in the appropriate section of `research.html` and update its title, authors, venue and links. To change the homepage portrait, replace `assets/andrea-papini.jpg` and update its image description in `index.html`.

Hover over the portrait, focus it with Tab, or press and hold on a touchscreen to play `assets/dahliabunni.gif`. Moving away, releasing the touch or pressing Escape restores the photo.

To change the email address, update the `mailto:` links in `index.html`, `about.html`, `supervision.html` and `cv.html`. The envelope icon uses the current theme's link color.

## Notes on the port

- The homepage, biography and CV list the University of Pisa appointment from December 2026. The teaching and supervision pages include the earlier work in Gothenburg.
- The bibliography follows the Research page in the main Google Sites menu. The older list linked from the homepage also contained a [withdrawn preprint](https://arxiv.org/abs/2007.05855), which appears under **Earlier preprint**.
- The TraceSphere code address printed in the Cohen–Müller–Papini preprint returned 404 during the migration. The paper link works. The research page notes the unavailable repository and keeps its URL in an HTML comment for future updates.
- The CV uses the title on the master’s thesis cover and the dates in the [organizers’ archive for TuBA 2024](https://indico.sns.it/event/62/page/8-past-events-2024). Bibliographic titles and venue details were checked against the linked records.

The content and original media come from [Andrea Papini’s Google Site](https://sites.google.com/view/apapini/home). The layout and palette follow [Ivan Di Liberti’s academic site](https://diliberti.github.io/).
