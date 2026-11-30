# Reproducible Bug Report

![Screenshot of the example running in the browser](docs/preview.png)

Build a bug report with numbered steps, expected and actual behavior, and an environment description.

[Live demo](https://skdas20.github.io/reproducible-bug-report/) · [Usage guide](docs/usage.md)

## How do I try the example?

Open the demo, select **Load example**, then **Build bug report**. The preview numbers each step and keeps expected and actual behavior separate.

## Features

- Clear environment, reproducible sequence, and expected versus actual sections.
- Optional attribution and a portable GitHub-ready draft.
- Local processing and Markdown export with no sign-in.

## How do I run my own copy?

Use this GitHub template and clone your copy. Run `npm run build` using Node.js 24 and serve `out/` with any static server. There are no runtime packages.

## FAQ

**What are the limits?** The tool does not verify the defect, scrub secrets, or open an issue for you.

**Where is my data sent?** Text stays in this browser tab and clears when you reload. Download a copy before leaving.

**How do I hide the credit?** Clear **Show template credit**. It also removes the credit line from future exports. Please keep it if you can.

## Built with this template

- [Official example](https://skdas20.github.io/reproducible-bug-report/)

Have an adaptation to share? Open a PR with a public link and a sentence describing it.

[MIT](LICENSE)
