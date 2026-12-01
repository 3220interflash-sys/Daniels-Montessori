# Daniels AMI Montessori — website

Website for Daniels AMI Montessori, Moratuwa, Sri Lanka.

**Live site:** https://3220interflash-sys.github.io/Daniels-Montessori/

## Design system
All design and development work follows [`DESIGN.md`](DESIGN.md): colours, typography, layout, components, photography, motion, accessibility and quality checks.

## Pages
| File | Page |
|---|---|
| `index.html` | Home |
| `about.html` | About us: story, founders, team |
| `approach.html` | Our approach: Montessori method, five areas, research, progress |
| `programmes.html` | Playgroup, Lower KG, Upper KG, Daycare, the school day and year |
| `life.html` | Life at Daniels: exhibition and school events |
| `parents.html` | Parent information: joining, documents, hours, fees, FAQ |
| `contact.html` | Contact details, visit booking form, map |
| `careers.html` | Careers |
| `gallery.html` | Photo gallery |

`curriculum.html`, `events.html` and `admissions.html` redirect to their new pages so old links keep working.

## Placeholders
Anything still to be confirmed shows a small yellow **To confirm** label (`class="todo"`). Search the HTML for `todo` to find them all. Once real details are in, add `.todo{display:none}` to the end of `assets/css/site.css`.

## Making updates
Every change committed to the `main` branch goes live automatically within a minute or two.

- **Text:** open the page's `.html` file on GitHub, click the pencil icon, edit, then "Commit changes".
- **Photos:** upload to `assets/img/` (plus a 900px copy in `assets/img/thumbs/`, and `.webp` versions of both) with the same file name to replace one.
- **Phone, WhatsApp, e-mail:** search the HTML files for `+94 77 000 0000`, `94770000000` and `hello@danielsmontessori.lk`; also update `assets/js/site.js`.
