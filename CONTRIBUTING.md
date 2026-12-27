# Contributing

## Docs

The docs live in [`docs`](docs), one page for all frameworks. [ez-kits](https://github.com/Ez-Kits/ez-kits) describes the format, and builds [ez-kits.org](https://ez-kits.org/hot-keys) from it.

1. Change the docs in the same pull request as the code. The Docs check builds the site with them, and tries every live demo with the packages of that pull request.
2. To see them on the site while you write, put a checkout of ez-kits next to this one and run this there:

   ```bash
   EZ_DOCS=hot-keys=../hot-keys/docs pnpm dev
   ```

3. A release copies them to the branch `docs/0`, which ez-kits.org reads. Nobody needs to edit that branch.

To publish a change of the docs without a release, run the Docs workflow by hand on `main`. The site shows the newest version on npm, so wait for the release if the docs describe something new.
