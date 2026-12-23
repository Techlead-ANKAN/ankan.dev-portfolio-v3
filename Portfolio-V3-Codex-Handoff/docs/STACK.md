# Recommended stack for a code-edited portfolio

Use **Next.js App Router, React and TypeScript with static export** for a fresh project. Keep a compatible existing frontend if one is already present. All public content ships with the site. There is no database, admin panel, sign-in flow, CMS or custom API.

| Area | Choice | Why |
| --- | --- | --- |
| Rendering | Next.js static export with `output: "export"` | Build a public page and case-study HTML from the same data. |
| Content | Typed modules in `src/content/` | Edit plain lists and objects in VS Code. Git history tracks changes. |
| Design | CSS modules and the supplied `theme.css` | Keep spacing, typography and colors easy to change. |
| Interaction | Native video, SVG, CSS transitions and React state | Handle switching projects, expanding media and moving the ruler. |
| Contact | Web3Forms client POST, direct email and HTTPS profiles | Static hosting with a public build identifier and email fallback. See [4C review](MESSAGE_FORM_REVIEW.md). |
| Checks | Node.js 24, ESLint, TypeScript, Playwright | Verify content and responsive behavior. |
| Hosting | Any compatible static host, for example Vercel | Deploy the generated `out/` directory. Rebuild when content changes. |

## Setup order for local Codex

1. Inspect the existing runtime, package manager and lockfile. In an empty project use Node.js 24 and npm with compatible stable Next.js and React versions. Record versions and keep one lockfile.
2. Configure a static export. Use local optimized image files with dimensions and responsive sources. Avoid default server-dependent image optimization. Use client components only for interactive controls.
3. Configure `dev`, `lint`, `typecheck`, `test:e2e` and `build` in the app. Run `node --test tools/content.test.mjs` independently. Use a static file server to smoke-test the export including deep links.
4. Commit source and approved public assets when requested. Keep the private references folder and local review screenshots out of published files. Rebuild and redeploy after editing the content.

The technologies shown in the artwork describe Ankan’s projects. They are independent of the portfolio’s own stack.
