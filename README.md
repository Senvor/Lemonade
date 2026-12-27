<div align="center">

# Lemonade

**Start a business. We'll fund it.**

<img src="images/logo.svg" alt="Lemonade logo" width="96" />

A business YSWS (You Ship, We Ship) idea for Hack Club: teens ship a real business, we ship funding to grow it.

**[Website](https://lemonade.senvor.dev/)**

<a href="https://lemonade.senvor.dev/"><img src="images/preview.png" alt="Lemonade landing page" width="800" /></a>

</div>

---

## What is it?

Lemonade is a YSWS idea I posted in the Hack Club Slack, and this repo is its landing page. The deal is simple.

**You ship:** a real business, with a working product or site and actual first customers.

**We ship:** funding to grow it, plus ad credits so people find you and free tools to get set up.

Like a lemonade stand, but real. It's still a draft. Lemonade launches once the #lemonade channel on the Hack Club Slack reaches 100 members, and the funding amounts are still being worked out with sponsors and Hack Club HQ.

## Why I Built It

A lot of teens I know already sell stuff or want to start something, but most Hack Club programs are about code and hardware. I wanted a YSWS where the thing you ship is a real business with real customers, and you get funding to grow it.

Like a lemonade stand, but real.

## Features

- **The deal as a term sheet**: what you ship and what we ship, side by side, so it's clear at a glance.
- **A playable lemonade stand**: pour cups, change your price and flip the sign open or closed.
- **Idea squeezer** that gives you a random business idea if you don't have one yet.
- **How it works** in 4 steps (Join, Build, Ship, Grow) that you tap through while a tree grows.
- **FAQ** that answers the usual questions, like who can join, if it's free and how funding works.
- **Sponsor jars** you can tap to see what a sponsor would be helping with.

## Rules (so far)

- Sell anything, but code your site or product yourself and track your hours.
- Teens run the business. A parent or guardian signs the paperwork, contracts and bank stuff.
- You don't need to form a company to start. Begin small with products or services.

## How to Join

Join #lemonade on the Hack Club Slack, or DM Senvor if you want to sponsor.

## Getting Started

### Dependencies

- A modern browser (Chrome, Firefox, Edge or Safari)
- Optional: a local server, like Python's

### Installing

```
git clone https://github.com/Senvor/Lemonade.git
cd Lemonade
```

There's nothing to build and no packages.

### Running it

- The quickest way is the live site at https://lemonade.senvor.dev/
- To run it locally, open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server
```

Then open http://localhost:8000.

## Help

- Fonts look off? Make sure the `fonts/` folder is still next to `style.css`, the fonts load from there.
- Buttons doing nothing? Reload the page, the little games need `script.js` to load.

## Tech Stack

- **HTML, CSS and plain JavaScript** - the page, no framework and no build step
- **Self-hosted fonts** - served from the repo
- **GitHub Pages** - hosting, with a custom domain

## Project Structure

```
Lemonade/
├── index.html      # the landing page
├── style.css       # all the styles
├── script.js       # header, nav highlight and small interactions
├── fonts/          # self-hosted fonts
├── images/         # logo, link preview and README picture
├── CNAME           # custom domain (lemonade.senvor.dev)
└── LICENSE
```

## What I Learned

- Writing a program pitch: rules, how it works, and a FAQ that answers questions before people ask
- Laying out the deal like a term sheet so it's clear at a glance
- Making a small playable lemonade stand in plain JavaScript
- Setting up a custom domain on GitHub Pages

## AI Usage

<!-- TODO: one or two lines on how you used AI here -->

## License

This project is licensed under the [MIT License](LICENSE). You're free to use, modify, and share it, as long as the original copyright notice is kept.
