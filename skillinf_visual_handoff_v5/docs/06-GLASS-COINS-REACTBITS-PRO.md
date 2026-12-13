# React Bits Pro — Glass Coins Integration

## Official references
- Installation: https://pro.reactbits.dev/docs/installation
- Component: https://pro.reactbits.dev/docs/components/glass-coins
- MCP setup: https://pro.reactbits.dev/docs/mcp

The official docs list Glass Coins under Glass & Chrome. It is described as glowing glass coins that flip and flow in a seamless loop. Props include colors, backgroundColor, pattern, count, size, speed, spin, twist, glow, interactive, paused and quality.

## Preconditions
- Node.js 18+.
- React project.
- shadcn/ui initialised.
- `components.json` at the project root.

If shadcn is not initialised, inspect current aliases/theme first and run `npx shadcn@latest init` only after backing up current config.

## Store key locally
Create or update `.env.local` beside `package.json`:

```dotenv
REACTBITS_LICENSE_KEY=PASTE_YOUR_PRIVATE_LICENSE_KEY_HERE
```

Never send the actual key through chat, never commit `.env.local`, never expose it as `VITE_REACTBITS_LICENSE_KEY` and never include it in browser code.

## Merge registries into components.json
Do not replace existing `$schema`, style, tailwind, aliases, iconLibrary or other fields. Merge only the `registries` property:

```json
{
  "registries": {
    "@reactbits-starter": {
      "url": "https://pro.reactbits.dev/api/r/starter/{name}.json",
      "headers": {
        "Authorization": "Bearer ${REACTBITS_LICENSE_KEY}"
      }
    },
    "@reactbits-pro": {
      "url": "https://pro.reactbits.dev/api/r/pro/{name}.json",
      "headers": {
        "Authorization": "Bearer ${REACTBITS_LICENSE_KEY}"
      }
    }
  }
}
```

Official docs state Starter registry serves animated components/setup skill (Starter+); Pro registry serves blocks, Application UI and Agent Kit (Pro/Ultimate). Check your actual entitlement before using Pro-only blocks.

## Optional agent setup
The official installer recommends:

```bash
npx react-bits-pro init
```

This sets up license key / registries and connects supported coding tools. Check Antigravity compatibility rather than assuming the MCP client is automatically registered.

## Install the requested component

```bash
npx shadcn@latest add @reactbits-starter/glass-coins-tw
```

Use the user's requested Tailwind variant. Do not install a similarly named package from a different registry.

## Skill installation (optional but useful)

```bash
npx shadcn@latest add @reactbits-starter/skill
```

This installs the React Bits Pro registry skill as project Markdown instructions for the agent.

## Suggested Skillinf tuning
Use this as the starting direction; inspect exact installed props and actual API before coding:

- colors: forest/emerald body tint plus lime/ivory rim highlight.
- backgroundColor: transparent.
- pattern: `stream` for splash, `ring` or `float` for auth background.
- count: 5–8 on mobile; 8–12 on desktop.
- speed: 0.35–0.55.
- glow: 0.45–0.7.
- interactive: false behind login/sign-up fields; optional true on splash only if tap gestures don't interfere.
- paused: OS reduced-motion or page not visible.
- quality: 0.45–0.65 mobile, profile desktop before using 1.
- keep coin size small enough to frame logo and copy; never place high-luminance coin directly behind text.
- root container is documented as filling parent with a 240px minimum height; ensure parent has explicit size and overflow clipping.

## Responsive / performance checklist
- Lazy load component on splash/welcome/auth only, where possible.
- Use IntersectionObserver or visibility-aware state to pause while offscreen.
- On `prefers-reduced-motion`, pause and show a static SVG fallback.
- Check WebGL availability; render `assets/motifs/glass-coins-static-fallback.svg` if unavailable.
- Profile on a mid-range Android phone; reduce quality/count if sustained frame drops occur.
- `pointer-events: none` on decorative layer behind form controls.
- Confirm keyboard, autofill and form tap targets remain unaffected.

## License and repository safety
The registry license key authenticates each registry request. Treat it as a private credential. `.env.local` must be in `.gitignore`; use Vercel environment variables only if build-time registry access is needed by the deployment workflow. The registry key should not be needed at runtime after component source has been installed into the repository.
