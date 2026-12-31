## Project Overview

Recyclarr documentation site built with Docusaurus.

### Branches

- `master` -- Production (`recyclarr.dev`). Documentation for the current stable release.
- `next` -- Preview (`next.recyclarr.dev`). New feature docs and breaking changes only.

Use `master` for retroactive documentation updates: clarifying existing features, adding missing
docs, rewording, configuration changes, and non-docs changes. Use `next` for documentation that
describes unreleased features or breaking changes.

On each Recyclarr minor or major release, Recyclarr's CI starts `publish-next.yml`, which
fast-forwards `master` to `next` so that new feature docs publish alongside the release.

### Conventional Commits

Classify the repository outcome, not the Recyclarr behavior being documented:

- Use `docs` for content changes, including documentation for new Recyclarr features.
- Use `feat` or `fix` for Docusaurus site behavior such as navigation, components, and redirects.
- Use `build` for dependencies and build configuration, `ci` for workflows, and `chore` for
  maintenance tooling.

Use a subject-area scope when useful, such as `docs(settings)` or `docs(custom-formats)`. Use `deps`
for dependency updates and omit the scope for repository-wide changes.

## Documentation Accuracy

Existing docs and change summaries are leads, not proof. Verify claims against upstream sources:

- Recyclarr source code and CLI help for behavior; its JSON schemas for YAML properties, types,
  defaults, and constraints
- Recyclarr configuration templates for template names and contents
- TRaSH Guides JSON data for custom formats, quality profiles, and `trash_id` values

YAML examples MUST use real `trash_id` values and validate against the schema.

## Verification

- Run `pre-commit run --files <files>` on modified files.
- Run `bun run build` (not `bun build`, which is Bun's bundler) after changing links, anchors,
  frontmatter IDs, sidebars, or redirects; broken links fail the build and broken anchors print
  warnings.

## Dependencies

Declare a package in `package.json` only when repo code or config imports or runs it, or an
installed package requires it as a peer dependency. Direct entries for transitive packages clutter
the manifest and produce Renovate PRs that change nothing: Bun installs a separate copy, and the
parent package keeps the version it requires.

## API Reference

`@scalar/docusaurus` renders the spec that Recyclarr publishes to `schemas.recyclarr.dev` at `/api`:
`next/` for `next` builds, `latest/` otherwise. The spec is the only API reference; fix its text
(operations, parameters, schemas) in the recyclarr server code.

- MUST NOT write API contract details in `docs/**`: routes, methods, request or response fields,
  status codes, headers, error codes, example bodies, or request examples. Each server change makes
  such text wrong without notice. Link to `/api` instead.
- Link to `/api` itself, never to an operation anchor (`/api#...`). Scalar builds anchors in the
  browser, so the site build cannot check them; name the spec section in prose instead.
- Document server behavior that holds whatever the client: job lifecycle, what a diagnostic means
  and when it clears, validation outcomes, and API key setup.
- When the spec lacks something a page needs, report it to the caller as a spec gap instead of
  documenting it.

## Web UI

Document only what the web UI cannot tell its user, on every page type: how to reach it and its
address rules, sign-in, sessions, reverse proxies, security, and server behavior the UI only
displays (such as how many finished syncs the server keeps, or what an instance status means for
future syncs).

- MUST NOT describe layout, controls, badges, ordering, open and close behavior, or what any part of
  a screen shows, even when a caller supplies a full description of the screen. Users learn a screen
  by looking at it, and each UI change makes such text wrong without notice.
- When a screen seems to need explaining, report it to the caller as a UI gap instead of documenting
  it.

## Prose Edits

MUST load the `humanizer` skill before writing or editing prose in any `docs/**` file (guide,
reference, or CLI). This applies to new pages and revisions alike, including single-paragraph edits.
Skipping it produces AI-voiced docs that get reverted.

## Deployment

Hosted on Cloudflare Pages with `trailingSlash: true`, so generated URLs end with `/`.

Redirects live in `static/_redirects`. Cloudflare Pages evaluates them before its own trailing-slash
308 normalization and matches paths exactly, so `/guide/foo` and `/guide/foo/` are distinct sources.
Always add both variants to avoid missed redirects or double hops.

Redirect capabilities:

- Can redirect TO fragments: `/old /new#anchor 301`
- Cannot redirect FROM fragments (anchors are client-side, never sent to server)

Limits: 2,000 static + 100 dynamic redirects, 1,000 chars per rule.

## Site Structure

- `sidebars.js` autogenerates one sidebar per `docs/` subdirectory; order pages with
  `sidebar_position` and directories with `_category_.yml`.
- Components available without imports are registered in `src/theme/MDXComponents/index.tsx`; import
  any other component explicitly.
- Styles are SCSS in `src/css/` and target version-specific Docusaurus classes (`.navbar__*`,
  `.menu__*`). After a Docusaurus upgrade, check navbar and sidebar styling on `/` and `/guide/` in
  light and dark mode and at narrow widths.

## Content Conventions

- Omit `id` in frontmatter when filename matches desired id; keep `id` when filename differs (e.g.,
  `list-custom-formats.mdx` with `id: custom-formats` for URL `/cli/list/custom-formats`)
- Headings MUST use explicit, concise anchors in MDX comment syntax: `## Heading {/*#anchor-id*/}`
- Hard wrap prose at 100 columns, filling each line before wrapping.
- Use `yml` for YAML code blocks and `bash` for shell commands, unless the page targets another
  shell (`powershell` on Windows pages).
- Link to docs with relative `.mdx` file paths (`../reference/settings/index.mdx`), not URLs. Use
  reference-style links (`[text][id]`, with `[id]: path.mdx` at page end); convert inline links in
  passages you edit.
- Admonitions: `:::info` (optional/context), `:::tip` (best practices), `:::warning` (pitfalls),
  `:::danger` (data loss risks). MUST have blank line after opening `:::type` and before `:::`.
  Titles use bracket syntax: `:::tip[My Title]`
- Emdashes (—) are acceptable in documentation for parenthetical phrases and emphasis

Target audience: Beginners to Recyclarr. Lead with outcomes, simple examples first. Never use "SQP"
in examples - those quality profile names are intentionally undocumented.

Readers know their operating system, shell, and deployment tools (PATH, file permissions, Docker,
Kubernetes, service managers). Document only what Recyclarr adds: the values, locations, and
settings it needs, how it behaves, and what changed between Recyclarr versions. Show a third-party
command only to set a Recyclarr-specific value, once, in the page's own shell; never variants for
other shells or tools. MUST NOT teach a tool's general use or write complete manifests; link the
tool's own docs instead.

## Documentation Principles

### Document Type Separation

The site uses three documentation types aligned to the Divio system:

- `docs/guide/` (tutorials/how-to): Learning and task-oriented. Step-by-step, complete workflows
- `docs/reference/` (reference): Technical descriptions. Terse, structured around configuration
- `docs/cli/` (reference): CLI command documentation. Mirrors `--help` output structure

Never mix types: tutorials teach concepts progressively; reference docs describe exhaustively,
within the [Web UI](#web-ui) limit.

### Reference Documentation Completeness

Reference pages for YAML configuration (`docs/reference/configuration/`) follow a consistent
structure:

**Page structure:**

1. Frontmatter with `title` and `description`
2. `<ServiceSupport>` component showing Sonarr/Radarr compatibility
3. Complete YAML example showing all properties in context
4. Brief intro paragraph explaining the parent node
5. Each property as a heading: `## \`property_name\` {/*#anchor*/}`

Settings reference pages (`docs/reference/settings/`) omit `<ServiceSupport>` because settings are
configuration-agnostic (they apply regardless of Sonarr/Radarr). Otherwise they follow the same
structure.

**Requirement markers** (first line after heading, always in this format):

- `**Required.**` - no default needed
- `**Optional.** *Default: \`value\`*` - literal defaults in backticks
- `**Optional.** *Default: No custom formats are synced*` - descriptive defaults in plain text
- `**Conditionally Required.** *Default: ...*` - explain the condition in the description

**Property documentation includes:**

- Requirement marker with default (as above)
- What the property does (1-2 sentences)
- Valid values or constraints (if applicable)
- Relationship to Sonarr/Radarr UI fields when relevant

**Nested property anchors** use prefixes to avoid conflicts: `{/*#rus-enabled*/}` for
`reset_unmatched_scores.enabled`, `{/*#qualities-name*/}` for `qualities[].name`.

Use admonitions sparingly - only when behavior is non-obvious or has important interactions.

### Writing for Readers

- Present essential information first; use `<details>` for advanced content
- Link selectively - each link adds cognitive load. On first mention: Recyclarr concepts link to
  reference pages, Sonarr/Radarr to official docs, TRaSH Guides to their site
- State prerequisites at page start; define acronyms on first use
- Provide complete, runnable Recyclarr configuration examples - not fragments requiring assembly
- State expected outcomes after significant steps

### Single Source of Truth

Every configuration property, behavioral concept, and factual claim MUST have exactly one
**canonical page** where it is fully documented. The canonical location is determined by document
type:

- Configuration properties: their reference page in `docs/reference/configuration/`
- Settings properties: their reference page in `docs/reference/settings/`
- CLI flags/options: their CLI page in `docs/cli/`
- Concepts (e.g., profile variants, guide-backed profiles): a dedicated reference page
- Platform-dependent tasks: what the setting or behavior means, on its reference page; how to do it
  on one platform or deployment, in that platform's guide

Removed or deprecated features belong only in upgrade guides, not in reference pages.

**Referencing canonical content from other pages:**

Other pages SHOULD characterize the concept in 1-2 sentences and link to the canonical page. The
characterization describes *what it does* and *why a user would care*, not *how it works in detail*.
This gives tutorials enough context to teach without re-documenting behavior.

Acceptable in non-canonical pages:

- Brief characterization (1-2 sentences) with a link to canonical page
- Complete YAML examples that include the property (examples MUST be runnable)
- Inline comments in YAML showing simple values (e.g., `# Settings > General > API Key`)

Prohibited in non-canonical pages:

- Re-explaining valid values, edge cases, or behavioral details
- Reproducing lists, tables, or enumerations from the canonical page, including lists of sibling
  pages; link their parent index page instead
- Documenting limitations or constraints (these belong on the canonical page only)

**Decision test:** If the behavior of a feature changed, would you need to update this page? If yes,
and it is not the canonical page, the content is too detailed. Reduce to a characterization and
link.

**When to create a dedicated page:** If a concept is referenced from 3+ pages and requires more than
a 2-sentence characterization to explain, it needs its own canonical page rather than being embedded
in a parent page's property documentation.

### Platform Differences (Sonarr/Radarr)

Default to unified documentation with inline callouts (e.g., `> **Radarr only**: ...`) for minor
differences. Use Docusaurus tabs when steps differ per platform. Split into separate pages only when
workflows are fundamentally different (>30% divergent content).

Document limitations in a dedicated `### Limitations {/*#limitations*/}` heading. Use
`<ServiceSupport>` for feature compatibility matrices.

## Special Pages

### Features Page

`docs/guide/features.mdx` - High-level capabilities overview. Describe *what* users can do, not
*how* (no field names, config details). When modifying docs, check if this page needs updates.

### Upgrade Guides

`docs/guide/upgrade-guide/` pages are historical snapshots; never retroactively update. Use anchor
IDs for breaking changes, `# <<< RENAMED` comments in before/after YAML examples. Avoid statements
about future releases (e.g., "will be removed in a future version"); document current behavior only.

A change belongs in an upgrade guide only when documented, supported behavior now requires users to
change their YAML, CLI scripts, or workflow. Fixing undocumented behavior, tightening validation of
invalid input, or changing implementation details is not breaking, even if someone relied on it.

Published upgrade guides MUST include a `<ReleaseDate date="YYYY-MM-DD" />` component immediately
after the frontmatter import block showing the release date of that major version. Use the date from
the GitHub release tag. The unreleased guide uses `<ReleaseDate />` without a date prop.

**Retention policy:** MUST keep only the four latest major versions. The latest major version is
typically unreleased and tracks deprecations during development. This means three published release
guides plus one unreleased guide. When a new major version begins development:

1. Create a new `vN.0.mdx` with `(Unreleased)` in the title and an admonition stating it tracks
   deprecations for the current development cycle
2. Delete the oldest upgrade guide to maintain four total
3. Add a redirect for the deleted page to `/guide/upgrade-guide`
