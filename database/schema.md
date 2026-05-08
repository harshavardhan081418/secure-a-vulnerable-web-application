# Database Schema (MongoDB)

All collections live in the `websec_lab` database.

## users
| Field     | Type     | Notes                                       |
|-----------|----------|---------------------------------------------|
| _id       | ObjectId | PK                                          |
| email     | string   | unique, lowercased                          |
| username  | string   | trimmed                                     |
| password  | string   | bcrypt hash (secure flow); plaintext (vuln) |
| role      | enum     | `user` \| `admin`                           |
| bio       | string   | user-controlled (XSS surface)               |
| ssn       | string   | "sensitive" demo field                      |
| createdAt | Date     |                                             |

## comments
| Field    | Type     | Notes                              |
|----------|----------|------------------------------------|
| author   | string   |                                    |
| body     | string   | raw HTML in vuln, sanitized in secure |
| createdAt| Date     |                                    |

## securitylogs
| Field    | Type     | Notes                             |
|----------|----------|-----------------------------------|
| type     | string   | login_success, login_failed, ...  |
| email    | string   |                                   |
| ip       | string   |                                   |
| userAgent| string   |                                   |
| details  | string   |                                   |
| createdAt| Date     |                                   |

## vulnerabilityreports
title, type, severity (low|medium|high|critical), exploited (bool),
mitigated (bool), description, mitigation, reporter, createdAt.

## incidents
title, category, severity, status (open|investigating|closed),
evidence ([string]), description, createdAt.
