---
'e2e': patch
---

`run_code` replaces a returned value it cannot walk instead of handing it back. A value nested deeper than the walker descends used to be returned as it stood, so a string inside it reached the model with the ledger never seeing it; it now reads `[too deep to redact]`.
