# Suresh Palliyaguru: official website
React + TypeScript + Vite. Needs Node 20.19+ or 22.12+.

    npm install
    npm run dev      # local development
    npm run build    # type-check and build into dist/

## Publishing
Upload `dist/` to Netlify, Vercel or Apache hosting. Direct links to every page work
(`_redirects`, `vercel.json` and `.htaccess` are included). The site expects to sit at the root of a domain.

## Add your details (copy `.env.example` to `.env`)
| What | Where |
|---|---|
| Contact form delivery | `VITE_CONTACT_ENDPOINT` (a form service URL that accepts JSON). Until set, the form says the message was not sent. |
| Site address, for link previews | `VITE_SITE_URL` |
| Email, phone, YouTube video IDs | `src/data/site.ts` |
| Portfolio photos | drop into `src/assets/images/gallery/<category>/` |
| Pageant photos | drop into `src/assets/images/pageants/` |
| Acting photos and other empty slots | `src/assets/images/acting/` and `slots/` (names in each README.txt) |
| Drama and film video embeds | `videoId` in `src/data/projects.ts` |

`scripts/` holds the one-off Python used to resize and cut out the photos and draw the logo.
