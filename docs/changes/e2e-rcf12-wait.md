---
bump: patch
---
**Fixed**
- **Two end-to-end tests no longer fail at random in CI** (test only):
  - TC-RCF-12 waits for the risk fields to be drawn in the order set up, instead of reading them once when the pop-up opens (RCF-04).
  - TC-OND-144 removes the publish time before it checks that no hidden total is in the published file. A time such as "…:57.271Z" contained "57.27" by chance (OND-144).

TC-RCF-12, TC-OND-144.
