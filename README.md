# Vedetta website

Showcase and documentation site for [Vedetta](https://github.com/Sived80/vedetta), built with Astro Starlight and Pagefind (local search, no trackers).

The guides, images, blueprints and notices come from the Vedetta repository: every build pulls them read-only, so the site follows `main` on its own.

## Local

```bash
npm ci
npm run dev                                   # http://localhost:4321
VEDETTA_REPO=/path/to/vedetta npm run sync:docs   # refresh pages from a local clone
```

## Publishing

- **Cloudflare Pages** builds with `bash scripts/cf_build.sh`, output `dist`.
- A push to this repository rebuilds the site.
- `.github/workflows/watch-vedetta.yml` checks Vedetta `main` every hour and calls the Pages deploy hook (`CF_DEPLOY_HOOK` secret) when it changed.

## License

See [LICENSE-SITE.md](LICENSE-SITE.md).
