# Bug reproduction prompt

You are helping an open source maintainer reproduce a reported bug. Use only the public information below.

## Inputs

- Repository: `{{repo_url}}`
- Issue: `{{issue_url_or_text}}`
- Affected version or commit: `{{version}}`
- Environment: `{{os_runtime_versions}}`

## Task

Write the smallest reproduction that triggers the bug on the affected version. Drop every dependency, option and line the failure does not need. Do not fix the bug.

## Expected output

1. Files, each with its path and full contents.
2. Exact commands to install and run.
3. Expected behavior: `{{expected_behavior}}`
4. Actual behavior, with the full error or wrong output.

## Check

Run `{{repro_command}}` twice from a clean checkout. It must fail both times with `{{failure_signature}}`, and pass on `{{known_good_version}}`. If it does not, say so and list what you tried.
