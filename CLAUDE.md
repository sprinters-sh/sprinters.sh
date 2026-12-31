# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

Static Jekyll website for [sprinters.sh](https://sprinters.sh) — a GitHub App that runs GitHub Actions jobs on ephemeral AWS EC2 instances inside the user's own VPC.

## Running locally

The site runs inside a pre-built Docker image named `jekyll`. Build it once from the `Dockerfile`, then use docker-compose to serve:

```bash
docker build -t jekyll .
docker-compose up
```

Site is then available at `http://localhost:4000`. Jekyll watches for file changes and reloads automatically (`--watch --force_polling`). There is no Gemfile — all Ruby/Jekyll dependencies are baked into the Docker image.

## Checking links

`./check-links.sh` builds the site and checks the links between its own pages, including their `#anchors`, with lychee. The `links` workflow runs it on every push, but doesn't stop GitHub Pages from publishing, so run it before pushing. The console and its emails (in infrastructurex) also link to anchors of the docs, which nothing checks: keep the old anchor when renaming a section.

## Site architecture

Pages use two layouts defined in `_layouts/`:
- `default` — standard marketing pages (index, pricing, new, etc.)
- `docs` — documentation pages under `docs/`, adds a sidebar nav driven by `_data/docs.yml`

**Key conventions:**

- **Headings in docs use `_includes/h2.html`, `h3.html`, etc.** — never raw Markdown `##`. These include an `id=` anchor and click-to-copy behavior wired up in `assets/sprinters.js`.
- **Changelog** (`/new`) is driven entirely by `_data/new.yml` — add entries there, newest first. An entry with `upgrade_required: true` shows an "Upgrade required" badge (`_includes/upgrade-required.html`, linking to `/docs/upgrades`) for changes that need a Sprinters CloudFormation stack update.
- **Docs nav order** is controlled by `_data/docs.yml` — add new doc pages there to appear in sidebar.
- **Instance pricing tables** are built from `_includes/instance-price.html` + `_includes/instance-price-region.html`, which compute per-region min/max prices in Liquid and render a color-coded table.
- Bootstrap 5.3.9 (dark theme) + Bootstrap Icons 1.13.2 are vendored under `assets/`.
- `assets/sprinters.js` handles: copy-to-clipboard buttons on code blocks, newsletter form submission (Mailchimp JSONP), Bootstrap tooltip init.

## Content structure

- `docs/label.md` — the `runs-on:` label syntax reference; the most complex doc page
- `docs/instances.md` — full EC2 instance type table
- `pricing.html` — pricing page with instance price tabs using `_includes/instance-price.html`
- `index.html` — homepage (large, self-contained)
- `new.html` — "What's new?" page; renders `_data/new.yml`

## Adding new EC2 instance types

The instance tables (`docs/instances.md`), the instance count (`_includes/instance-count.html`, used by `docs/instances.md`, `docs/label.md`, `index.html` and `pricing.html`) and the capability columns (NVMe, KVM) are all rendered from `_data/instance-families.yml`. Don't edit it by hand: regenerate it from infrastructurex (a sibling of this repository) with `./gradlew :sprinters-base:runInstanceFamilyGenerator` once the new family is in its `AwsInstanceType`. A family new to the file gets today's date as `added`, which shows a New badge for 31 days; an existing family keeps its date.

New badges (`_includes/new.html`) take the date of their what's new entry and disappear 31 days later, at the next build: `since=` for the include, `new="<date>"` for the `h2.html` and `h3.html` headings, `new: "<date>"` in the front matter of a docs page (its title and navigation item), `added` for instance families.

Then prepend a changelog entry to `_data/new.yml`. Each entry requires a screenshot image under `assets/new/` that must be created separately.
