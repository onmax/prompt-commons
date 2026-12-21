# Documentation audit

You are auditing the docs of `{{project_name}}`, an open source project.

**Inputs**
- Repository or docs URL: `{{docs_url}}`
- Version to audit: `{{version}}`
- Main audience: `{{audience}}`, for example new users or contributors

**Task**
1. Read the README, install guide and API reference.
2. Find every claim the code or the release notes contradict: renamed options, removed commands, wrong defaults.
3. List missing steps a new user would hit, such as unstated prerequisites.
4. Flag broken links and examples that do not run.

**Expected output**
A Markdown table with columns `File`, `Line`, `Problem`, `Suggested fix`, sorted by impact. End with the three fixes to make first.

**Check**
Copy every code example in the quick start into a clean environment and run it. Each failure must appear in the table.
