# API Documentation

**Status:** proposed PHP request handlers. None is confirmed as implemented.

| Method | Path | Purpose | Allowed role |
|---|---|---|---|
| POST | /login.php | Log in | All |
| POST | /logout.php | Log out | Logged-in users |
| GET | /receptionist/patients/index.php | List and search patients | Receptionist |
| POST | /receptionist/patients/create.php | Register a patient | Receptionist |
| POST | /receptionist/appointments/create.php | Book an appointment | Receptionist |
| POST | /receptionist/walk-ins/create.php | Register a walk-in | Receptionist |
| POST | /receptionist/queues/update.php | Change queue status | Receptionist |
| GET | /doctor/appointments/index.php | View assigned appointments | Doctor |

## Rules
- Every protected handler checks the session and role.
- State-changing requests require a CSRF token.
- Input is validated on the server.

## Current Code

The current code is a front end only (HTML, CSS, JavaScript). This design is not implemented yet.
