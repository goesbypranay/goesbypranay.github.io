# Pranay’s Workbench

![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-222222?logo=github&logoColor=white)
[![Deploy portfolio](https://github.com/goesbypranay/goesbypranay.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/goesbypranay/goesbypranay.github.io/actions/workflows/deploy.yml)

This is my personal portfolio and blog. It brings together my work in social media publishing, video editing, and blogging, along with what I’m learning about building for the web.

[Live portfolio](https://goesbypranay.github.io/) · [About my journey](https://goesbypranay.github.io/about.html) · [Blog](https://goesbypranay.github.io/blog.html)

![Workbench illustration from the portfolio homepage](public/workbench-small.webp)

---

## Why I Built It


I wanted one place to show what I did and put the results in context. For example, the Relaxing Page project includes its 20 million views alongside the reporting dates and what that same dashboard showed about earnings. Building the portfolio also gave me a reason to work through things I wanted to understand better, from responsive layouts to how a change on GitHub becomes a live page.

## What’s on the Site

| Section | What you’ll find |
| --- | --- |
| Projects | The pages, channels, and blog I worked on, what I handled, and selected results. |
| Evidence galleries | Screenshots from the analytics tools I used. You can swipe, drag, use the arrow keys, or jump with the navigation dots. |
| Skills | A rundown of the publishing, analytics, and web development work I’ve done. |
| About my journey | How I went from experimenting with publishing online to building websites. |
| Blog | A place for notes on what I build and what I learn along the way. |

### A Few Projects

| Project | What I worked on |
| --- | --- |
| Relaxing Page | Edited and published Facebook Reels and tracked their performance. One 28-day report showed 20 million views. |
| YouTube publishing | Edited clips, handled uploads, wrote titles, made thumbnails, and tracked views and watch time in YouTube Studio. |
| Financial Fire | Set up a domain, wrote seven posts, checked how the blog appeared in Google Search, and worked through AdSense review. |

[See all projects and their evidence](https://goesbypranay.github.io/#projects)

---

## How It Works

React renders the portfolio and its interactive components. Project descriptions live in `src/content.js`, while screenshot sources and captions live in `src/project-evidence.js`. The galleries request smaller previews for the cards and lazy-load screenshots as needed.

Vite runs the Markdown blog generator at build time. The generator reads files from `posts/`, creates a page for each post, and updates the blog index. GitHub Actions builds the site and publishes the resulting static files to GitHub Pages.

## Technology Stack

| Part | Technology |
| --- | --- |
| Interface | React, JavaScript, HTML, and CSS |
| Local development and production build | Vite |
| Blog posts | Markdown with optional YAML front matter |
| Markdown rendering | markdown-it |
| Deployment | GitHub Actions and GitHub Pages |

## Run Locally

Use Node.js 24, the version used by the deployment workflow, with npm and Git installed.

```bash
git clone https://github.com/goesbypranay/goesbypranay.github.io.git
cd goesbypranay.github.io
npm ci
npm run dev
```

Open the local URL printed by Vite. To build and preview the production output:

```bash
npm run build
npx vite preview
```

## Project Structure

| Path | What it contains |
| --- | --- |
| [`src/main.jsx`](src/main.jsx) | Homepage and profile tiles |
| [`src/content.js`](src/content.js) | Project descriptions, skills, and profile links |
| [`src/project-evidence.js`](src/project-evidence.js) | Screenshot URLs, captions, and display settings |
| [`src/project-gallery.jsx`](src/project-gallery.jsx) | Gallery controls and media loading |
| [`src/site-layout.jsx`](src/site-layout.jsx) | Shared header, main area, and footer |
| [`src/styles.css`](src/styles.css) | Styles used across the site |
| [`posts/`](posts/) | Markdown source files for blog posts |
| [`scripts/blog.mjs`](scripts/blog.mjs) | Blog page generation and pagination |
| [`public/`](public/) | Images, favicon, and other static assets |
| [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) | GitHub Pages build and deploy workflow |

## Add a Blog Post

Create a Markdown file such as `posts/my-first-post.md`.

```markdown
---
title: "What I learned building my portfolio"
description: "A few notes on building and publishing the site."
date: "2026-12-13"
permalink: "my-first-post"
---

Write the post here in Markdown.
```

The next build creates `/blog/my-first-post.html` and adds it to the blog index. Posts are ordered newest first, with eight per archive page. Keep each permalink unique and stable so links to published posts continue to work.

## Deployment

A push to `main` runs the deployment workflow. It installs dependencies with `npm ci`, builds the site into `dist/`, and publishes that folder to GitHub Pages. The public build also generates a sitemap, a `robots.txt` file, and canonical URLs.

[View deployment runs](https://github.com/goesbypranay/goesbypranay.github.io/actions/workflows/deploy.yml)

## Contact

you can reach me at [goesbypranay@gmail.com](mailto:goesbypranay@gmail.com).
