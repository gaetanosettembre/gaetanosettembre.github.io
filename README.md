<div align="center">

<img src="assets/img/profile_2026_400.jpg" alt="Gaetano Settembre" width="140" style="border-radius: 50%;">

# Gaetano Settembre

**EO Sensor Systems & AI/ML Engineer · Ph.D. in Computer Science and Mathematics**

Source code of my personal academic website.

[![Website](https://img.shields.io/badge/website-gaetanosettembre.github.io-2e7a82?style=for-the-badge&logo=githubpages&logoColor=white)](https://gaetanosettembre.github.io)

[![Google Scholar](https://img.shields.io/badge/Google_Scholar-4285F4?style=flat-square&logo=googlescholar&logoColor=white)](https://scholar.google.com/citations?user=LheWAmcAAAAJ)
[![ORCID](https://img.shields.io/badge/ORCID-0000--0002--0592--8575-A6CE39?style=flat-square&logo=orcid&logoColor=white)](https://orcid.org/0000-0002-0592-8575)
[![ResearchGate](https://img.shields.io/badge/ResearchGate-00CCBB?style=flat-square&logo=researchgate&logoColor=white)](https://www.researchgate.net/profile/Gaetano-Settembre)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square)](https://www.linkedin.com/in/gaetano-settembre/)

</div>

---

## About

I work on **AI/ML-based on-board processing for satellite payloads** at Leonardo S.p.A. – Space Division.
My research background is in **low-rank models for Earth observation data**, hyperspectral imaging and
machine learning, developed during my Ph.D. at the University of Bari Aldo Moro.

The website collects my professional experience, publications, academic activities and a way to get in touch.

## What's on the site

| Section | Content |
| --- | --- |
| **About me** | Short bio, CV download and latest news |
| **Skills** | Main areas of expertise and the tools I use |
| **Resume** | Professional experience and education |
| **Publications** | Journal articles and conference papers, with DOI links |
| **Activities** | Talks, workshop organization, peer review, projects, teaching |
| **Photo Gallery** | Moments from conferences and research visits |
| **Contact** | Office location and a contact form |

## Built with

- Plain **HTML, CSS and JavaScript**, hosted on **GitHub Pages**: no build step
- [Bootstrap 5](https://getbootstrap.com/) and [Bootstrap Icons](https://icons.getbootstrap.com/), [Academicons](https://jpswalsh.github.io/academicons/), [Devicon](https://devicon.dev/)
- [AOS](https://michalsnik.github.io/aos/), [Typed.js](https://github.com/mattboldt/typed.js), [Swiper](https://swiperjs.com/), [GLightbox](https://biati-digital.github.io/glightbox/)
- **Contact form** backed by a small [Google Apps Script](https://developers.google.com/apps-script) web app
  (no third-party form service)
- Based on the [iPortfolio](https://bootstrapmade.com/iportfolio-bootstrap-portfolio-websites-template/) template by BootstrapMade

## Repository structure

```text
.
├── index.html               # the whole website (single page)
├── privacy-policy.html
├── assets/
│   ├── css/main.css         # site styles (template + customizations)
│   ├── js/main.js           # menu, animations, gallery, contact form
│   ├── img/                 # profile photo, gallery, logos
│   ├── cv/                  # CV in PDF
│   └── vendor/              # third-party libraries
├── _apps-script/
│   └── contact-form.gs      # contact form backend (not published by GitHub Pages)
├── sitemap.xml
└── robots.txt
```

## Run it locally

No dependencies to install: serve the folder with any static server.

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Every push to `main` is published automatically on GitHub Pages.

## Updating the content

- **News**: add a `<li>` at the top of `#news-list` in `index.html` (newest first).
  The first three are shown, the rest are behind the "Show all news" button.
- **Publications**: copy one of the `.pub-item` cards in the `#portfolio` section and update title, DOI, authors and venue.
- **Gallery**: add a `.swiper-slide` in `#photogallery`. Use JPG images about 1200px wide and a descriptive `alt` text.
- **CV**: replace `assets/cv/CV_SettembreG.pdf`, keeping the same file name.

## Contact form

The form in `index.html` sends messages to a Google Apps Script web app running on my own Google account,
which forwards them by email. The source is in [`_apps-script/contact-form.gs`](_apps-script/contact-form.gs).

Spam protection: a hidden honeypot field, a minimum time to fill in the form, an hourly limit and length limits on every field.

To deploy a new version of the script:

1. Paste the code into the project on [script.google.com](https://script.google.com).
2. **Deploy → Manage deployments → Edit → Version: New version**: the `/exec` URL stays the same.
3. If you create a *new* deployment instead, update `data-endpoint` on `#contact-form` in `index.html`.

## License

The website content (text, photos, CV) is © Gaetano Settembre, all rights reserved.
The original template is © [BootstrapMade](https://bootstrapmade.com/) and is used under its
[license](https://bootstrapmade.com/license/); third-party libraries in `assets/vendor/` keep their own licenses.
