# Vercel Deployment Notes

The repository already contains a Vite-compatible `vercel.json`:
- Build: `npm run build`
- Output: `dist`
- SPA fallback: `/(.*) -> /index.html`

Recommended workflow:
1. Connect `tnex0734-ops/SkillINF-app` to Vercel.
2. Set production branch to `main`.
3. Use a feature branch or PR Preview deployment to review guided mode before merging.
4. Merge to `main` only after desktop and mobile review.

Before deployment, run:
- `npm run typecheck`
- `npm run lint`
- `npm run build`

Verify that mobile shows only the edge-to-edge app, desktop shows the explorer/phone/guide panel, and every guide flow can start, go back/next, skip, exit and replay.

Do not commit Vercel tokens, API keys or private environment values. No backend or new server environment variables are required for this local prototype guide mode.