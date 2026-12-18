# Nientra Recon Lab

A deliberately vulnerable static site, built as a target for **ReconTriage** (Nientra's own
recon-triage tool). It exists so the tool can be demonstrated against known findings instead of
someone else's system.

**VULNERABLE LAB - for security testing only, do not use for anything real.**
No accounts, no login, no real data, nothing stored. Every record served by `/api/user` is invented.

## Intentional weaknesses

| # | Weakness | Where |
|---|----------|-------|
| 1 | No security headers (CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy), permissive CORS | every response |
| 2 | Reflected query parameter, written into the page as HTML | `/search.html?q=` |
| 3 | Open redirect | `/api/go?next=` |
| 4 | IDOR-style JSON endpoint, no authorization check | `/api/user?id=` |

The redirect is restricted to example.com / example.org on purpose, so this lab can never be used
as a phishing hop.

## Demo

```
python recontriage.py triage  lab-scope.txt
python recontriage.py headers lab-headers.txt
python recontriage.py report  sample-findings.json
```

`lab-headers.txt` is a saved copy of this deployment's real response headers.
