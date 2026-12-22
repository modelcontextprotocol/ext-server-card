# Cloudflare Pages setup

This guide covers the one-time setup for publishing the VitePress documentation site. It does
not configure Cloudflare or change DNS. The project still needs to be created in the Cloudflare
dashboard.

## Pages project settings

Create a Pages project from `modelcontextprotocol/ext-server-card` with these settings:

| Setting                | Value                  |
| ---------------------- | ---------------------- |
| Project name           | `server-card`          |
| Framework preset       | `VitePress`            |
| Production branch      | `main`                 |
| Root directory         | `/` (repository root)  |
| Build command          | `npm run docs:build`   |
| Build output directory | `docs/.vitepress/dist` |

No environment variables are required. The site builds on Node 20 (used by CI) and Node 22
(the default in Cloudflare's current build image). To pin a version, set `NODE_VERSION` to
`20`.

The site is served from the domain root, so VitePress needs no `base` setting. Assets such as
the favicon and logo are in `docs/public/` and are copied to the root of the build output.

The project name matters: DNS PR
[#27 in modelcontextprotocol/dns](https://github.com/modelcontextprotocol/dns/pull/27)
proposes `server-card.pages.dev` as the CNAME target. The Tasks extension uses the project
name `ext-tasks` (`tasks.extensions.modelcontextprotocol.io` points to `ext-tasks.pages.dev`).
If maintainers prefer `ext-server-card` for consistency, change PR #27's target to
`ext-server-card.pages.dev` before it is merged.

## Associate the custom domain, then publish DNS

1. Create the Pages project and wait for its first deployment to succeed.
2. In the Pages project, open **Custom domains** and add
   `server-card.extensions.modelcontextprotocol.io`.
3. Check whether Cloudflare automatically created the required DNS record for the domain.
   Do not add a duplicate record if it did; have DNS maintainers reconcile that existing
   record with PR #27 before merging.
4. If the record was not created automatically, have a maintainer review and merge
   [DNS PR #27](https://github.com/modelcontextprotocol/dns/pull/27). It adds a CNAME from
   `server-card.extensions` to `server-card.pages.dev`.
5. Return to the Pages project and confirm that the custom domain is active after DNS has
   propagated.

Associate the custom domain in Pages before merging or otherwise publishing the CNAME. PR #27
is currently open and still requires review and merge; no Cloudflare dashboard or DNS changes
have been made as part of this repository work.
