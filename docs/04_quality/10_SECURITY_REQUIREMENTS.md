# Security Requirements

The system handles personal and medical information, so security is considered from the beginning.

### Account Security

- Store passwords as hashes using password_hash().

- Verify them with password_verify().

- Regenerate the session ID after login.

- Destroy the session on logout.

### Data Protection

- Use prepared statements for database queries.

- Validate all submitted data on the PHP server.

- Escape displayed text with htmlspecialchars().

- Use CSRF tokens on forms that change data.

- Do not show detailed database errors to users.

- Never publish real passwords on GitHub.

- Use HTTPS if deployed beyond the local computer.
