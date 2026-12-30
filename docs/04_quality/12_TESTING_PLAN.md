# Testing Plan

Each module will be tested separately and then together.

| **Test**                | **Expected result**                    |
|-------------------------|----------------------------------------|
| Valid login             | Correct dashboard opens                |
| Invalid login           | Access denied with safe message        |
| Page without permission | Blocked or redirected                  |
| Valid patient data      | Record stored and shown                |
| Missing patient data    | Message shown, nothing stored          |
| Patient search          | Matching records shown                 |
| Valid appointment       | Stored with correct patient and doctor |
| Invalid date or time    | Request rejected                       |
| Walk-in registration    | Visit and queue entry created          |
| Queue update            | New status saved and shown             |
| Server restart          | Saved records remain                   |

These tests are planned. Actual results will be recorded after each test is performed.
