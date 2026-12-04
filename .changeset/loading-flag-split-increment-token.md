---
"oxlint-plugin-react-doctor": patch
---

Fix `no-loading-flag-reset-outside-finally` warnings on a latest-request guard in `finally` when the request token is read right after a separate increment of the same ref, such as `requestRef.current += 1; const request = requestRef.current;`. Only that guard in `finally` is affected. Other patterns the rule accepts, such as an effect cleanup that invalidates a request and pairs it with a restart, still need the token from `const request = ++requestRef.current`.
