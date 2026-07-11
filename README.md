# Peak Mind Psychiatry — Website

A clean, static rebuild of [peakmindclinic.com](https://www.peakmindclinic.com/) — the original is a Wix site, so this is a hand-built HTML/CSS version that mirrors the layout, content, and branding, and is fully editable and host-anywhere friendly (e.g. GitHub Pages).

## Structure

```
peak-mind-site/
├── index.html            # Home
├── about.html            # About Peter Clauter, PMHNP-BC
├── child-adolescent.html # Child & Adolescent service page
├── adults.html           # Adults in Tech & Engineering service page
├── athletes.html         # Athletes & Performance service page
├── contact.html          # Contact
├── css/styles.css        # Shared styles / brand system
└── assets/logo.png       # Peak Mind Psychiatry logo
```

## Local preview

Open `index.html` in a browser, or run a local server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy with GitHub Pages

Push this folder to a GitHub repo, then in the repo go to **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / root**. Your site will publish at `https://<username>.github.io/<repo>/`.

## Notes

- Booking links point to the live IntakeQ page: `https://intakeq.com/booking/cmoama`
- Images from the original Wix site are placeholders here (styled gradient blocks); drop real photos into `assets/` and swap the `.imgbox` blocks for `<img>` tags to finish.
- Content is current as of the rebuild date and can be edited directly in the HTML files.
