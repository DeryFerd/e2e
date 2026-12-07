---
'@e2e-dev/bidi': patch
---

`bidi({ chromiumSandbox })` turns Chromium's sandbox on where it is off by default, which is Linux, where root and most containers cannot start it. The engine hardcoded `--no-sandbox` there with no way back, while `@e2e-dev/web` has offered the option since it shipped the sandbox on.
