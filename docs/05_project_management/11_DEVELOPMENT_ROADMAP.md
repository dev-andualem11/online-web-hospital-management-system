# Development Roadmap

The system will be built in this order.

1.  Prepare the project folder and test PHP

2.  Inspect and document the database

3.  Create and test the connection

4.  Build the shared layout and styles

5.  Add login, sessions and roles

6.  Build patient management

7.  Build department and doctor management

8.  Build appointments

9.  Build walk-in registration

10. Build queue management

11. Add medical records

12. Build dashboards and reports

13. Test the whole system

14. Update the documentation

Each feature is tested before the next one begins.

## Installation and Setup

### Required Software

- XAMPP with Apache, PHP and MySQL or MariaDB.

- A code editor and a web browser.

- MySQL Workbench or phpMyAdmin.

- Git for version control.

### Steps to Run the Project

- Install XAMPP and open its Control Panel.

- Start Apache and MySQL.

- Copy the project folder into htdocs.

- Confirm that the hospital_management database and tables exist.

- Set the database connection details.

- Open http://localhost/hospital-web/ in the browser.

The address must match the folder name inside htdocs.

## Troubleshooting

- **Apache does not start:** Another program may be using the port

- **MySQL does not start:** Port conflict or another database service

- **Connection failed:** Host, database name, username and password

- **Unknown database:** Confirm hospital_management exists

- **Column not found:** Compare the query with the real schema

- **PHP shown as text:** Open the page through localhost

- **Error 404:** Folder name and address under htdocs

- **Blank page:** Apache and PHP logs

Detailed error display should be enabled only during local development.
