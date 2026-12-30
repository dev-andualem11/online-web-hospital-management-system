# Queue Management Logic

**Status:** proposed rules, to be agreed by the team.

## Status Flow
- WAITING to SERVING
- WAITING to SKIPPED
- SERVING to COMPLETED
- SERVING to SKIPPED

## Queue Number
- Numbers restart at 1 each day for each department.
- The number is generated on the server inside a transaction.
- A unique key on department, date and number prevents duplicates.

## Calling the Next Patient
The system selects the lowest waiting number for that department and marks it SERVING.
