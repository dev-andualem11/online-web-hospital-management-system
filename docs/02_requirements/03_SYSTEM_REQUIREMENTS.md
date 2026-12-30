# System Requirements

## Scope of the Project

The system is planned for one hospital. It does not aim to connect several hospitals or branches.

### Included Modules

- **Authentication and users:** Login, logout and account management

- **Dashboard:** Summary information by role

- **Patients:** Registration, search and updates

- **Doctors:** Doctor profiles and specialization

- **Departments:** Organization of hospital units

- **Appointments:** Booking and status tracking

- **Walk-in registration:** Visits without appointments

- **Queues:** Numbering and order of service

- **Medical records:** Restricted visit information

- **Reports:** Overview of system activity

Patient self-service will be included only if the team confirms it in the final scope.

## Users and Roles

The system identifies each user's role after login and opens the matching dashboard.

- **Administrator:** Manage users, departments, doctors, records and reports

- **Receptionist:** Register patients, book appointments, handle walk-ins and queues

- **Doctor:** View assigned appointments and permitted medical information

- **Patient:** View and request own appointments, if self-service is included

### Role-Based Access Control

Permissions must be checked on the PHP server for every protected operation. Hiding a menu item in HTML or JavaScript is not enough, because a user could still open the page address directly.

A patient may access only their own permitted information. Medical records are limited to authorized staff.

## Patient, Doctor and Department Management

### Patient Management

Patient fields include ID, names, gender, age or date of birth, phone and address.

- Register a patient and view records.

- Search by name, phone or patient ID.

- Edit details, and delete only when permitted.

### Doctor Management

Doctor fields include ID, names, gender, specialization, phone, email and department.

- Register and display doctors.

- Search by name, specialization or phone.

- Update or deactivate doctor information.

### Department Management

- Add, view, search and update departments.

- Connect doctors to their departments.

- Prevent deletion when dependent records exist.

## Appointments and Walk-in Registration

### Appointments

An appointment links an existing patient with an existing doctor, and records the date, time, reason and status.

- **PENDING:** Waiting for approval

- **APPROVED:** Accepted and scheduled

- **COMPLETED:** Visit finished

- **CANCELLED:** Will not take place

The system should reject invalid or conflicting bookings.

### Walk-in Registration

- Find the patient or register a new one.

- Select the department or doctor.

- Register the visit.

- Create a queue entry and give the patient a number.

## Non-Functional Requirements
- Usable in a modern web browser and responsive on small screens.
- Data remains available after the server restarts.
- Error messages are clear and do not expose system details.
