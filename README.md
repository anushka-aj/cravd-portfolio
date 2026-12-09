# Cravd case study

This is the portfolio page for Cravd, a lunch-planning app for UC San Diego students that our team built for COGS 123 (Social Computing) in Fall 2026. The page covers the idea, the working prototype, two rounds of in-class testing, what testing showed about lunch as a social situation, and who built what.

- Live page: https://h7torres.github.io/cravd-portfolio/
- The app itself: https://cravd-app-murex.vercel.app ([source](https://github.com/h7torres/cravd-app))

## What's on the page

The page follows the order of a typical COGS 123 final portfolio:

1. **The idea.** Why "anyone free?" in a group chat often ends with eating alone.
2. **How a lunch happens on Cravd.** A phone stays pinned on screen while five short chapters scroll past: say you're free, send an invite, see who's down, let Blend pick, browse real dining hall food. The phone's screen changes with each chapter, and a yellow ring marks the part being described.
3. **The setting and existing tools.** A table comparing group chats, Triton Taste, HDH menus and scheduling polls with Cravd.
4. **Ten-week timeline.** A yellow "sun" moves along a navy horizon as you scroll.
5. **Round 1 and Round 2.** What we tested, what changed between rounds, and the Week 10 numbers the app logged itself: 20 invites, 15 yeses, 14 with a dish picked, 5 meals posted.
6. **Reflection.** Course readings applied to what we saw: social translucence (Erickson & Kellogg), newcomers and critical mass (Kraut et al.), imagined audiences (Marwick & boyd; Bernstein et al.) and value sensitive design (Friedman et al.).
7. **What we learned, slides, recorded talk, team and references.**

## How it's built

Plain HTML, CSS and a little JavaScript. There's no framework and no build step, so the files in this repo are exactly what the browser loads.

```
index.html     all of the page's content
styles.css     layout and look
script.js      pinned-phone chapters, timeline sun, chart animation, nav highlight
img/           screenshots of the working app
assets/        fonts (self-hosted) and the favicon
```

A few details worth knowing:

- **The look comes from the app.** It uses the same UC San Diego navy, blue and yellow as Cravd, the same rounded pill buttons, and the same two typefaces: Bricolage Grotesque for headings and Figtree for body text. Both fonts are bundled in `assets/fonts`, so the page doesn't depend on Google Fonts.
- **The pinned phone** uses `position: sticky` and an `IntersectionObserver` that switches screens when a chapter reaches the middle of the viewport. On phones it turns into a screenshot after each chapter.
- **The timeline sun** is a CSS custom property (`--p`) that the script updates on scroll.
- **Reduced motion is respected.** If the system has "reduce motion" on, the crossfades and the sun animation are turned off and the content is just shown.
- **Screenshots are real.** They're captures of the working app on a demo profile, not mockups. Names in them are classmates' demo accounts from the testing sessions.

## Editing it

Everything you'd want to change is in `index.html`.

Places still waiting for real content are marked as yellow boxes that start with **Fill in:**. You can find them with:

```bash
grep -n "Fill in" index.html
```

They cover session setup, participant quotes, preliminary research, a photo of the setting, the slide and video links, and each person's non-code work. Delete each box once its content is in.

To embed the talk and slides, replace the two boxes in the "See it, hear it, try it" section with iframes. YouTube's share menu has an Embed option, and Google Slides has File → Share → Publish to web → Embed.

## Previewing locally

Any static server works. From this folder:

```bash
python3 -m http.server 5180
```

Then open http://localhost:5180. `npx serve` works too.

## Deploying

This repo is published with GitHub Pages (Settings → Pages → deploy from `main`, root folder). Every push to `main` updates the live page within a minute or so.

## Credits

Team Cravd: Hernany Torres, Sneha Kuppili, Anushka and Juan Vasquez.

Dish names and dining halls in the app come from [Triton Taste](https://tritontaste.com), used with their permission.
