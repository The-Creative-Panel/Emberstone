# The Emberstone Bakery

The website of the Emberstone Bakery, the witch-owned bakery in Tanner, North Carolina from
*Hearth*, a story by Joel Green on [The Creative Panel](https://joelgreen.studio/).

Live at **emberstone.joelgreen.studio**. Astro, static, deployed to Cloudflare Workers on push.

- `pnpm dev`: local site at http://localhost:4324
- `pnpm build`: builds to `dist/`
- `pnpm run deploy`: build and deploy with Wrangler

The bakery is closed in the story right now: set `CLOSED` at the top of `src/pages/index.astro`
to `false` when it reopens.
