---
bump: patch
---
**Fixed**
- **Number fields of records keep the number you typed** — "1,5" is no longer saved as 15: it is refused with "use a dot for decimals (1.5)"; "0x1F", "1e3" or "0b11" are refused instead of being saved as another number. Commas are accepted only between thousands ("1,500.25") (RCF-04, KB-282).

TC-RCF-03.
