# FirstVille Cleaning Services

Bilingual Romanian/English service website for FirstVille Cleaning Services, serving Bucharest and surrounding areas. The project uses TanStack Start/Router, React 19, TypeScript, Tailwind CSS v4, and the repository's existing Lovable-compatible Cloudflare build configuration.

## Development

Install the committed dependencies with Bun and start the development server:

```sh
bun install --frozen-lockfile
bun run dev
```

Available checks:

```sh
bunx tsc --noEmit
bun run lint
bun run test
bun run build
```

Romanian is the default language. English and Romanian are selected with `?lang=en` and `?lang=ro`; the page language and SEO metadata follow that query parameter. Quote requests are prepared locally and handed to WhatsApp; the site does not submit form data to a backend.

## Deployment metadata

Set `VITE_SITE_URL` to the final public origin (for example, the owner's chosen production domain) in the deployment environment. This enables absolute canonical/social URLs and the `url` property in the structured data. The sitemap endpoint derives its host from each incoming request. No production domain is currently configured in this repository.

## Lovable

Continue this project in the existing [Lovable editor](https://lovable.dev/projects/ca2fab47-15bb-49bd-950c-7ebfc670806e). The repository's original setup documents that changes pushed to `main` sync back to this Lovable project.

The bundled WebP photos are illustrative Unsplash stock imagery, not photographs of FirstVille's completed work or customer projects. See [image sources and provenance](docs/IMAGE_SOURCES.md); the Unsplash license permits commercial use without mandatory attribution: https://unsplash.com/license.
