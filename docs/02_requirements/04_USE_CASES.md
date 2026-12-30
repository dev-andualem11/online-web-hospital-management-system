# Use Cases

## UC1: Log in
- **Actor:** Any user
- **Precondition:** The user has an account
- **Main flow:** Enter credentials; the system verifies them and opens the role dashboard.
- **Alternative:** Invalid credentials are refused.

## UC2: Register a patient
- **Actor:** Receptionist
- **Precondition:** Logged in
- **Main flow:** Enter patient details; the system validates and saves them.
- **Alternative:** Missing data shows a message.

## UC3: Book an appointment
- **Actor:** Receptionist
- **Precondition:** Patient and doctor exist
- **Main flow:** Select patient, doctor, date and time; save as PENDING.
- **Alternative:** A conflicting time is rejected.

## UC4: Register a walk-in
- **Actor:** Receptionist
- **Precondition:** Logged in
- **Main flow:** Find or register the patient; choose a doctor or department; issue a queue number.
- **Alternative:** New patients are registered first.

## UC5: Call the next patient
- **Actor:** Receptionist
- **Precondition:** Patients are waiting
- **Main flow:** Select Call next; the status changes to SERVING.
- **Alternative:** An absent patient is marked SKIPPED.

## UC6: Record a visit
- **Actor:** Doctor
- **Precondition:** An assigned visit exists
- **Main flow:** Open the patient visit and save the medical record.
- **Alternative:** Unauthorized access is refused.

## UC7: Manage users
- **Actor:** Administrator
- **Precondition:** Logged in as administrator
- **Main flow:** Add, update or deactivate accounts.
- **Alternative:** Duplicate accounts are refused.
