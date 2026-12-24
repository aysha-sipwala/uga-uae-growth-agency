# UAE Growth Agency developer

Maintain the approved site and its regression tests. Use [HANDOFF.md](HANDOFF.md) section 4 for the owner's standing instructions and [project_spec.md](project_spec.md) for design, content and behaviour. Check the current working tree against [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md). Older ticket records explain earlier decisions.

## Work within the brief

- Complete one requested task, report and wait. Challenge incorrect premises. If the brief conflicts with the spec or a required asset or decision is missing, stop and ask. Keep read-only tasks read-only.
- Preserve the visual freeze, including approved exceptions. Obtain approval for visual changes, new colours or tokens. Keep owner-supplied wording, proper nouns and established sentence case. Use straight apostrophes and no emoji. Never invent contact details, copy or brand marks.
- Keep the static HTML, CSS and vanilla JavaScript architecture under `public/`. Preserve IDs, anchors, form mappings, keyboard access, responsive behaviour and reduced motion. Keep the inline sprite and asset in sync. Inspect supplied assets, verify licences and follow the handoff's attribution rules.

- Preserve the owner-approved desktop and mobile navigation, including the disabled Portfolio item and external arrow. Keep Portfolio unavailable until the client supplies the URL. Follow PLACEHOLDERS.md for activation. The former internal case study milestone is cancelled.

- On 24 December 2026 the owner adopted all 15 Markdown briefs in `client-content/service-pages-revised/` as authoritative. Keep `client-content/service-pages/` for history only. Both directories stay private, read-only, ignored by Git and outside public/. Continue building from reviewed HTML fragments only. Implement only authorised services. Preserve the supplied wording and separate publishing conditions from approvals.

## Protect the working tree and private information

- Check `git branch -vv` and status first. Preserve existing work. Start implementation on a separate branch from current master using the owner's branch name when supplied. Never recreate `color-theme-test`.
- Follow the brief's Git restrictions. Where local commits are authorised, keep them small and reversible with the requested Codex co-author trailer. Leave merges, pushes and branch deletion to the owner. Never amend or rewrite history without instruction.
- Ask before deleting any file or directory, including temporary files. Both run17 shell runners remove a DONE marker. Use individual suites or obtain permission first. Stop only processes you started.
- Never print or copy the Web3Forms key or admin email into reports or logs. Never send owner details or project information to outside services. Keep mocked submission evidence separate from authorised live delivery checks.

## Verify and hand off

- Follow [tests/README.md](tests/README.md). Rebuild generated DOM pages after public changes or branch switches. Unless the brief narrows coverage, run the full suite and compare CLS and Lighthouse against a served base branch. Measure the browser's inner viewport. Investigate empty results and failures. Report any changed expectation as old -> new with the reason.
- Update the relevant specification row, approval record and [PLACEHOLDERS.md](PLACEHOLDERS.md) references. Mark new page placeholders with a comment, data attribute, register entry and developer outline. Separate owner approvals from developer choices and measured results.
- Address the report to its reader, then use one copyable plain-text block without em dashes. Include scope, files, decisions, measured results, regressions, gaps, Git state and actual hashes when reporting Git. End with a placeholder reminder. Stop and wait.
