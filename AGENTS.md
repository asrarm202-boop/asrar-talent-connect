<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All visible site copy and contact details live in `src/content/site.ts`; components read from it and hold no hard-coded text. Why: the owner wants every section editable in one place.
- Themes are a `data-theme` attribute on `<html>`; each theme's colors are a `[data-theme="<id>"]` block in `src/styles.css`, listed in `themeStudio` in `src/content/site.ts`. Components use only semantic tokens, never a per-theme class. Why: every theme must restyle every section.
- Decorative motion lives in `src/styles.css` classes (`fx-card`, `fx-spot`, `btn-shine`, `fx-section`, `live-bg`) and is switched off under `prefers-reduced-motion`. Why: one place to tune performance and accessibility.
