<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep session content in the shared sessions data and render matching/ordering games separately from quizzes so new sessions reuse the existing hub without changing old games.
- Add new session content as data in src/data/sessions.ts (optional tabLabel, speaker, sections, callout fields); a session whose games list is empty shows the "Game coming soon" placeholder instead of a game.
