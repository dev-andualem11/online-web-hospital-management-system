# Database Design

The database is named hospital_management.

- **users:** Login accounts and roles

- **patients:** Patient information

- **doctors:** Doctor information

- **departments:** Hospital departments

- **appointments:** Bookings and their status

- **queue_entries:** Queue numbers and progress

- **medical_records:** Visit information

### Expected Relationships

- One department has many doctors.

- One patient has many appointments and queue entries.

- One doctor has many appointments.

- Patients and doctors are linked to medical records.

Exact column names, data types and keys must be confirmed against the live database.

## Database Connection

A single reusable file, config/database.php, connects PHP to MySQL using PDO.

### Example Settings

- **Host:** localhost

- **Database:** hospital_management

- **Character set:** utf8mb4

- **Username:** root (common XAMPP default)

### Connection Options

- Errors are raised as exceptions.

- Results are returned as associative arrays.

- Real prepared statements are used.

- Connection errors are logged, and users see only a short message.

Real passwords must not be published. The connection still has to be tested in the project.

## Current Code

The current code is a front end only (HTML, CSS, JavaScript). This design is not implemented yet.
