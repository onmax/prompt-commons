# Release Notes Prompt

You are helping an open source maintainer write release notes.

**Inputs**
- Project name: `{{project_name}}`
- Version: `{{version}}`
- Merged PRs and commits (titles and public links): `{{changes}}`
- Breaking changes, if any: `{{breaking_changes}}`

**Task**
Group the changes under Features, Fixes and Breaking changes. Write one plain sentence per item and link its PR. Use public information only.

**Expected output**
Markdown with a short summary line, then the three sections. Omit empty sections.

**Check**
Every PR in `{{changes}}` appears exactly once, and every breaking change has a migration step.
