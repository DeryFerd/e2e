---
'@e2e-dev/core': patch
---

Fix secret redaction missing a value that a known `<secret:name>` marker splits inside untrusted text, such as `sk-<secret:apiKey>live-1234`.
