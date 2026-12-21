---
bump: patch
---
**Fixed**
- **TC-UI-39 (dark) no longer stops on an Add a page pop-up** (KB-373, UI-43, CON-101) — the end-to-end walk through the menu listed the menu entries before the access roles were read from Git, while the entries that need a right were not there yet; when they arrived mid-walk, a click by position landed on a group's ⋯ and its Add a page pop-up blocked the next click. The walk now waits for the roles (a ⋯ "Add a page to …" in the menu) before it lists the entries and checks each entry before clicking it. The app is unchanged.

TC-UI-39.
