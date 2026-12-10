# Aina Ganiu — portfolio redesign

A one-page portfolio for **Ganiu Aina**, Business Intelligence Analyst in Lagos.
It covers his projects, stack, experience, testimonials and contact details.

Live site: **https://iamchivic.github.io/aina-ganiu/**

## Design

The look follows the Mixpanel `DESIGN.md` from
[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md):
an off-white canvas ruled by hairlines, graphite pill buttons with a trailing
chevron, prismatic violet-to-coral light behind the hero and the contact band,
and wine and pine chapters for the featured case study and the numbers.

Type: Instrument Sans in place of Garnett, with one Newsreader italic for the
testimonial quote.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The page: hero, approach, work, stack, quotes, experience, project index, contact |
| `styles.css` | Design tokens, layout, responsive rules |
| `app.js` | Menu toggle, testimonial switcher, 28-row project index, contact form |
| `assets/` | Portrait, project previews, testimonial photos |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Run it locally

```bash
python3 -m http.server 3000
```

Then open `http://localhost:3000`.

## Contact form

There is no backend. The form opens the visitor's email app with the subject
and message ready to send to `ainaganiu@gmail.com`.

## Contributors

- **IamChivic** — repository owner, build and deploy
- **Ganiu Aina** — content, projects and experience

Design analysis: Mixpanel, from awesome-design-md. That document is a
third-party analysis and is not affiliated with Mixpanel.
