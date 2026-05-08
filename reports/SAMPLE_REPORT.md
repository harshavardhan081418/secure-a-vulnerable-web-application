# Vulnerability Report — Sample

**Title:** NoSQL Injection in `/api/vuln/login`
**Severity:** Critical
**OWASP:** A03:2021 — Injection
**Reporter:** lab-student
**Date:** 2026-05-07

## Summary
The login endpoint passes the request body directly to `User.findOne`,
allowing Mongo query operators to bypass authentication.

## Steps to Reproduce
1. POST `/api/vuln/login` with `{"email":{"$ne":null},"password":{"$ne":null}}`.
2. Receive valid JWT for the first user (admin).

## Evidence
See `screenshots/01-nosql-injection-burp.png`.

## Impact
Full account takeover including admin privileges.

## Mitigation
Validate `email` as `isEmail()` and `password` as a string before querying.
Implemented in `backend/routes/secure.js`.

## Status
- Exploited: Yes
- Mitigated: Yes (`/api/secure/login`)
