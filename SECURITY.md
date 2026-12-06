# Security Policy

## Supported Versions

Currently, only the `main` branch is actively supported with security updates.

| Version | Supported          |
| ------- | ------------------ |
| `main`  | :white_check_mark: |

## Reporting a Vulnerability

Fonidara is a non-custodial risk management protocol. We take the security of our users' funds and data extremely seriously.

If you discover a security vulnerability, please **do not** open a public issue. Instead, report it directly to the team:

- **Email:** security@fonidara.com
- **Response Time:** We will acknowledge your report within 24 hours.

We ask that you give us reasonable time to address the issue before any public disclosure. We deeply appreciate the work of security researchers and will credit valid reports.

## Scope

The following are in scope for security reports:

- Smart contract interactions on Solana.
- Transaction building and signing logic in the frontend.
- Authentication/authorization in the Developer API portal.
- Any potential for user fund loss or unintended exposure.

The following are out of scope:

- Issues in third-party dependencies (report to the maintainer of that package).
- Demo wallet data inconsistency (the demo wallet is intentionally mocked for review purposes).
- Denial of Service (DoS) attacks on the Vercel-hosted frontend.
