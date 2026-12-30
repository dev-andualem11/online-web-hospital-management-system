# System Architecture

The system follows a simple three-part web architecture.

- **Web browser:** HTML, CSS, JavaScript

- **PHP server:** Controllers and business rules

- **MySQL database:** Related tables

### How a Request Works

- The user opens a page or submits a form.

- The browser sends a request to a PHP file.

- PHP validates the request and checks the user's permission.

- PHP queries MySQL using prepared statements.

- MySQL returns data or confirms the change.

- PHP sends the resulting page back to the browser.

## Project Folder Structure

Files are organized by user role and purpose, so members can work on separate parts.

- **index.php, login.php, logout.php:** Entry and authentication pages

- **config/:** Database connection

- **includes/:** Shared authentication, header, sidebar and footer

- **admin/:** Administrator pages

- **receptionist/:** Patient, appointment, walk-in and queue pages

- **doctor/:** Appointments, patients and medical records

- **patient/:** Patient dashboard, appointments and profile

- **assets/:** CSS, JavaScript and images

- **database/:** Schema and sample data

- **docs/:** Project documentation

This is a suggested structure. Folders will be added as features are built.
