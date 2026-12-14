---
bump: minor
---
**Changed**
- **The other sources of the Tool Validations master list merge by themselves** — another Azure DevOps query, a Windchill export or a manual list has its new and changed tools added to the master list as soon as its data changes (a row added, changed or hidden, an export imported, the query fetched, **Edit mapping…** saved), by whoever may change the list; if someone without the right changed it, the next Tool Owner or co-owner who opens Tool Validations merges it. Tools gone from a source are never marked or removed automatically — that stays with **Merge into master list…**. Saved to Git as a background job (Retry after a failure), one merge at a time. A source whose mapping is still **Guessed** waits ("Not merged yet: confirm the mapping"); its tab shows "Merged automatically …" afterwards. **Merge into master list…** stays for on-demand use (TVL-41, TVL-42, TVL-43; TVL-05 and TVL-12 changed; LIM-581).
