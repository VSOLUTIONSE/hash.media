# Converting a Web App Page into a Pixel-Perfect WordPress Replica

A reusable, end-to-end workflow for rebuilding a modern front-end page (Next.js /
React / plain HTML) as an editable WordPress page on an existing site, via the
`easy-mcp-ai` MCP server. Derived from the `thefaabstory` conversion.

---

## 0. TL;DR of the approach

1. **Audit** the source repo — components, CSS tokens, data, assets.
2. **Connect** to the target WordPress MCP endpoint with a JSON-RPC PowerShell helper.
3. **Upload** the source images to the WP Media Library (two-step signed upload).
4. **Build a self-contained HTML artifact** with all styles scoped under one root class
   (`.tf-page`) and animations as `@keyframes`.
5. **Create a canvas page** (`template: elementor_canvas`) so the theme header/footer is
   bypassed and your exact markup is served.
6. **Push the HTML as page content**, verify the template applied.
7. **Screenshot-verify** desktop + mobile with `agent-browser`, compare to source.
8. **Finalize**: publish on request, create a preview link, set front page if asked.

This gives you a page that is **pixel-accurate**, **self-contained**, and still
**editable in the WP editor** (it is raw HTML/CSS in a page, not locked inside a widget tree).

---

## 1. Prerequisites

| Need | Notes |
|------|-------|
| Target WP site with `easy-mcp-ai` plugin | Capabilities: pages, media, Elementor widget schemas, preview links |
| MCP endpoint URL + Bearer token | `https://<site>/wp-json/easy-mcp-ai/v1/mcp`, header `Authorization: Bearer wpmcp_...` |
| Source app checked out locally | To read components, `globals.css`, `lib/data.ts`, and copy assets |
| PowerShell 5.1 | Helper below. Works cross-platform with minor tweaks |
| `agent-browser` CLI | For screenshots and DOM verification |
| `curl` | For the signed media PUT upload |

> MCP tools are **not** exposed as native tools in OpenCode here. Talk JSON-RPC
> directly via HTTP (`tools/call`). Inspect available tools with `tools/list`.

---

## 2. Phase 1 — Audit the source app

Read these first (adjust to your framework):

- **Page composition** — `app/page.tsx` / route file. Note the section order and props.
- **Components** — hero, split sections, nav, footer, music/audio widget, icons.
  Capture the **exact Tailwind classes** (`object-cover object-center`, `basis-[55%]`,
  `px-6 py-14 md:px-16 md:py-16`, `max-w-[560px]`, gradients, blur, etc.).
- **Global CSS** — `app/globals.css`: CSS custom properties (palette), `.t-*` type
  helpers, `.btn`, `.nav-link`, gradients, keyframes (`rise`, `eq-bar`).
- **Data** — `lib/data.ts`: brand name, couple names, date, nav items, section rows,
  feature cards. This is the source of truth for copy.
- **Assets** — `public/images/*`. Note intrinsic dimensions, orientation, and any
  `object-position` crop (e.g. `object-[50%_28%]`).
- **Fonts** — find the `@import`/`next/font` families and weights (e.g. Lora + Open Sans).

Map each Tailwind utility to an explicit CSS rule while you read. Do **not** re-derive
values later from screenshots.

**Fidelity checks that matter**
- Image `object-fit` + `object-position` (crop framing is the #1 visible mismatch).
- Section proportions (e.g. 58/42 split), max-widths, and vertical padding.
- Eyebrow letter-spacing / uppercase, serif display scale via `clamp()`.
- Animation names, durations, easing (e.g. `cubic-bezier(.23,1,.32,1)`), delays.
- Duplicated/mangled copy in the source (emoji corruption, typos) — decide and note it.

---

## 3. Phase 2 — Design tokens & scoping

Put every token on a single root wrapper so the replica can live inside a foreign theme
without leaking styles:

```css
.tf-page{
  --primary:#6b2237; --primary-deep:#57192d; --on-primary:#faf8f5;
  --surface:#faf8f5; --ink:#221c26; --muted:#5a5260;
  --silver:#c8c9d1; --silver-soft:#c8c9d1b3; --silver-line:#c8c9d14d;
  --display:'Lora',Georgia,'Times New Roman',serif;
  --body:'Open Sans','Segoe UI',system-ui,sans-serif;
  font-family:var(--body); color:var(--ink); background:var(--surface);
  overflow-x:hidden;
}
.tf-page,.tf-page *{box-sizing:border-box;}
```

Rules that kept the replica from colliding with the WP theme:
- **Scope every selector**: `.tf-page .tf-hero { ... }`, never bare `.hero`.
- Reset margins/padding only **inside** `.tf-page` (`h1,h2,p,figure,ul,li,div`).
- Prefix all classes (`tf-nav`, `tf-hero`, `tf-btn`, ...).
- Reset interactive defaults: `.tf-page button{font:inherit;border:0;background:none;...}`.
- Indicate selection: `.tf-page ::selection{...}`.

---

## 4. Phase 3 — MCP helper (PowerShell)

Save as `%TEMP%\mcp.ps1` and dot-source it.

```powershell
$ErrorActionPreference = "Stop"
$global:McpUrl   = "https://<site>/wp-json/easy-mcp-ai/v1/mcp"
$global:McpToken = "wpmcp_xxxxxxxx"
$global:McpId    = 100
$global:McpHeaders = @{
  "Authorization" = "Bearer $($global:McpToken)"
  "Content-Type"  = "application/json"
  "Accept"        = "application/json, text/event-stream"
}

function McpRaw($name, $argObj) {
  $script:McpId++
  $body = @{ jsonrpc="2.0"; id=$script:McpId; method="tools/call";
             params=@{ name=$name; arguments=$argObj } } | ConvertTo-Json -Depth 40
  $resp = Invoke-WebRequest -Uri $global:McpUrl -Method Post -Headers $global:McpHeaders `
            -Body $body -UseBasicParsing -TimeoutSec 180
  return $resp.Content
}

function McpText($name, $argObj) {
  $raw = McpRaw $name $argObj
  $j = $raw | ConvertFrom-Json
  if ($j.result -and $j.result.content) {
    return (($j.result.content | ForEach-Object { $_.text }) -join "`n")
  } elseif ($j.error) {
    return "ERROR: " + ($j.error | ConvertTo-Json -Depth 8 -Compress)
  } else { return $raw }
}
```

### Critical bug to avoid
Do **not** name the parameter `$args` — it collides with PowerShell's automatic
`$args` variable and throws `Missing required parameters: filename`. Use `$argObj`.

### Discovery snippets

```powershell
. "$env:TEMP\mcp.ps1"
McpText "tools/list" @{}                                  # list every tool
McpText "wp_list_pages" @{ per_page = 50 }                # find existing IDs / front page
McpText "wp_get_page" @{ page_id = 1404 }                 # read current content
```

Inspect Elementor capability before committing to a strategy:

```powershell
McpText "elementor_list_widget_schemas" @{}
McpText "elementor_get_widget_schemas" @{ widget_types = @("heading","text-editor","image") }
```

> If there is **no HTML/Code widget**, you cannot reproduce exact markup with Elementor
> widgets. Choose the **canvas page strategy** below.

---

## 5. Phase 4 — Upload media (two-step signed upload)

The plugin uses a two-step flow (a direct multipart upload usually fails on large files):

1. **Request an upload slot** with metadata.
2. **PUT the bytes** to the signed `upload_url` before `expires_at`.
3. **Commit** by calling `wp_upload_media` again with the `upload_id`.

```powershell
# 1) compute metadata
$file = "C:\path\to\hero.jpeg"
$bytes = [IO.File]::ReadAllBytes($file)
$sha = (Get-FileHash $file -Algorithm SHA256).Hash.ToLower()
$size = $bytes.Length
$name = "project-hero.jpeg"

$step1 = McpText "wp_upload_media" @{
  filename = $name; size = $size; sha256 = $sha
} | ConvertFrom-Json

# 2) PUT bytes (fallback to POST -T if 403/405/rest_no_route)
$putUrl = $step1.upload_url
Invoke-WebRequest -Uri $putUrl -Method Put -InFile $file -ContentType "application/octet-stream" -UseBasicParsing

# 3) commit
$done = McpText "wp_upload_media" @{
  filename = $name; upload_id = $step1.upload_id
} | ConvertFrom-Json

# result: $done.attachment_id, $done.url
```

Notes
- Save a manifest (`uploaded_images.json`) mapping `local → name → id → url → alt`.
- WP may append `-scaled` to large JPEGs (`hero-scaled.jpeg`); **always use the URL
  returned by the commit call**, not the filename you guessed.
- Serve images from the Media Library URLs in the page HTML.
- **Audio/video mime is strict.** `.m4a` was rejected with
  `File content does not match the declared file type (audio/mpeg)`. The upload schema
  had no mime override in that session. Convert to `.mp3` (needs `ffmpeg`) or accept a
  visual-only toggle.

---

## 6. Phase 5 — Build the self-contained HTML artifact

Create a single file, e.g. `wordpress-theme/<slug>/<slug>-preview-home.html`, containing:

```html
<style>
@import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;1,400&family=Open+Sans:ital,wght@0,400;0,500;1,400&display=swap');
html{scroll-behavior:smooth;scroll-padding-top:90px;-webkit-font-smoothing:antialiased;}
/* all scoped .tf-page rules */
@keyframes tf-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes tf-eq{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}
</style>

<div class="tf-page" id="top">
  <!-- nav, hero, story, details, registry, footer, fab -->
</div>
<script>/* nav scroll-blur toggle */</script>
<script>/* music/audio toggle */</script>
```

Guidelines
- One root wrapper, prefixed classes, scoped CSS (Section 3).
- Use the Media Library URLs for `<img src>`.
- Reproduce crop framing faithfully: `object-fit:cover; object-position:50% 28%`.
- Keep animations as CSS keyframes; toggle state classes from tiny scripts
  (e.g. add `.is-scrolled` after `scrollY > 8`).
- **Avoid `loading="lazy"` in the replica** — it complicates screenshot verification and
  adds nothing on a single-page design.
- Use entity escapes for symbols (`&#128141;` for 💍) to dodge encoding corruption.
- Prefer **simple scripts** over clever one-liners (`Array.prototype.forEach`, nested
  ternaries, `aria-pressed` toggles) — see the payload-hang pitfall in Section 10.

---

## 7. Phase 6 — Choose the page strategy

| Option | Markup fidelity | Editable | When |
|--------|-----------------|----------|------|
| **Canvas page** (`template: elementor_canvas`), raw HTML in content | Exact | Yes (HTML view) | Default for pixel-perfect replicas |
| Elementor widget tree | Approximate | Drag/drop | Only if widgets cover the design |
| Custom child theme templates | Exact | Code only | Reusable multi-page theme |

For exact replicas, use a **canvas page**: it disables the theme header/footer so only
your markup renders. The theme's global CSS may still load, hence the `.tf-page` scoping.

---

## 8. Phase 7 — Create the page

```powershell
$html = Get-Content ".\<slug>-preview-home.html" -Raw
$page = McpText "wp_create_page" @{
  title    = "theFAABstory"
  slug     = "thefaabstory"
  status   = "draft"
  template = "elementor_canvas"
  content  = $html
} | ConvertFrom-Json
# $page.page_id, $page.link
```

Then **verify the template actually applied** (this is essential):

```powershell
$render = McpText "wp_get_page" @{ page_id = $page.page_id; context = "edit" }
# Confirm in the rendered output / fetched HTML:
#   body class contains  page-template-elementor_canvas  and  elementor-template-canvas
#   your <style> appears right after the body skip-link
#   no theme header markup is present
```

Re-fetch the page HTML over HTTP if needed and grep for the body classes.

---

## 9. Phase 8 — Screenshot verification

Use `agent-browser`:

```powershell
agent-browser open "https://<site>/?page_id=<id>&preview=true&easy_mcp_ai_preview=<token>"
agent-browser screenshot --full-page          # desktop
agent-browser set viewport 390 844
agent-browser screenshot                     # mobile
```

Checklist
- Desktop: nav transparent at top, blurred after scroll; hero crop & gradient; section
  proportions; image-first ordering on mobile; footer + floating button position.
- Mobile: nav stacks, title wraps, split sections stack with `order:-1` on the image.
- **Lazy-load gotcha:** below-the-fold images may screenshot blank. Scroll to the section
  first, wait, then capture — the image is fine, the screenshot timing was not.
- Compare against the source page side by side for crop, spacing, and type scale.

---

## 10. Phase 9 — Known pitfalls & fixes

### Large content pushes hang (`wp_update_page` / `wp_create_page`)
- Symptom: timeouts at 120–300 s; server does **not** apply the change.
- Observed threshold: ~18.7 KB of page content became intermittent; 18.4 KB was stable.
- Bisection findings: styles alone OK, markup alone OK, style+markup OK; a script using
  `Array.prototype.forEach` + ternaries + `aria-pressed` pushed it over.
- Mitigations:
  1. Keep page content lean; **move large CSS to an uploaded stylesheet** or the theme's
     `style.css` and enqueue it, leaving only markup + minimal JS in the page.
  2. Use **two tiny `<script>` blocks** instead of a compact IIFE.
  3. Retry once; if a save hangs, assume it **did not apply** and re-read the page.
  4. Prefer editing the smaller pieces (styles vs markup vs script) to isolate the hang.

### `$args` collision
- Rename helper param to `$argObj` (Section 4).

### `wp_create_preview_link` argument name
- It requires **`post_id`**, not `page_id`:
  `McpText "wp_create_preview_link" @{ post_id = 1404 }`
- Preview tokens expire (~60 min). Generate close to when the user will view it.

### Media / mime
- `.m4a` → rejected as mismatch for `audio/mpeg`; no mime override → convert to `.mp3`.
- Always trust the returned URL (`-scaled` suffixes).

### Lazy-loaded images in screenshots
- Scroll into view before capturing; do not "fix" a working image.

### Copy corruption in source
- If the source has mangled emoji/typos, decide explicitly (replicate vs clean) and note it.

### Don't publish by default
- Create as **draft**. Publish / set-front-page only on explicit request.

---

## 11. Phase 10 — Finalize

- Generate a preview link: `wp_create_preview_link { post_id }`.
- Summarize for the user: page ID, slug, template, status, preview URL, media IDs,
  any visual-only features (e.g. music toggle without audio), and the anchors/links used.
- Offer: publish, set as front page, build subpages, wire audio.

---

## 12. Reusable checklist (copy per project)

**Audit**
- [ ] Page composition + section order
- [ ] Components + exact classes (fit/position/splits/padding/max-width)
- [ ] Global CSS tokens + type helpers + keyframes
- [ ] Data/copy source of truth
- [ ] Assets + intrinsic size/orientation
- [ ] Fonts + weights

**Build**
- [ ] Scoped `.root` CSS with tokens
- [ ] Prefix all classes; reset inside root only
- [ ] Media URLs from upload manifest; correct crop framing
- [ ] CSS keyframes + tiny scripts; eager images
- [ ] Entity escapes for symbols

**Publish**
- [ ] Upload media (two-step), save manifest
- [ ] Create draft canvas page
- [ ] Verify `elementor-template-canvas` body class
- [ ] Desktop + mobile screenshots (lazy-load aware)
- [ ] Preview link (valid ~60 min)
- [ ] Report + offer publish/subpages/audio

---

## 13. Quick command reference

```powershell
. "$env:TEMP\mcp.ps1"

# discovery
McpText "tools/list" @{}
McpText "wp_list_pages" @{ per_page = 50 }
McpText "elementor_list_widget_schemas" @{}

# -- media: step 1 --
$step1 = McpText "wp_upload_media" @{ filename=$n; size=$s; sha256=$h } | ConvertFrom-Json
# -- media: step 2 (bytes) --
Invoke-WebRequest -Uri $step1.upload_url -Method Put -InFile $f -ContentType "application/octet-stream" -UseBasicParsing
# -- media: step 3 (commit) --
$done = McpText "wp_upload_media" @{ filename=$n; upload_id=$step1.upload_id } | ConvertFrom-Json

# page
$page = McpText "wp_create_page" @{ title=$t; slug=$sl; status="draft"; template="elementor_canvas"; content=$html } | ConvertFrom-Json
McpText "wp_get_page" @{ page_id=$page.page_id; context="edit" }

# preview
McpText "wp_create_preview_link" @{ post_id=$page.page_id }

# screenshots
agent-browser open "<preview-url>"; agent-browser screenshot --full-page
```

---

## 14. Worked example (thefaabstory)

- Source: Next.js 16 + Tailwind v4 wedding page (Abisoye & Favour).
- Target: `olawearityourway.com`, Blocksy theme 2.1.53, Elementor active, front page `443`.
- Result: page `1404`, slug `thefaabstory`, template `elementor_canvas`, **draft**,
  content 18,744 B, verified desktop + mobile.
- Media: `1400` hero, `1401` story, `1402` details (all `-scaled.jpeg`), `1403` registry `.png`.
- Tokens: primary `#6b2237`, surface `#faf8f5`, ink `#221c26`, silver `#c8c9d1`;
  Lora + Open Sans; `tf-rise` / `tf-eq` animations.
- Notes: music toggle visual-only (`.m4a` rejected, no `ffmpeg`); nav/buttons use in-page
  anchors (`#story`, `#details`, `#registry`) because only the homepage was replicated.
