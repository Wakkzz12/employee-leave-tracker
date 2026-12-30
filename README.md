# Employee Leave Tracker

A web-based leave management system for AsiaPro Butuan. It allows authorized staff to maintain employee records, file and manage leave requests, monitor leave credits, and review leave history in one place.

## Table of Contents

1. [Project Description](#project-description)
2. [Objectives](#objectives)
3. [Features](#features)
4. [Technologies and Tools Used](#technologies-and-tools-used)
5. [Installation and Setup](#installation-and-setup)
6. [Running the Application](#running-the-application)
7. [Using the Application](#using-the-application)
8. [Project Structure](#project-structure)
9. [Troubleshooting](#troubleshooting)
10. [Group Members and Contributions](#group-members-and-contributions)

## Project Description

The Employee Leave Tracker is a Laravel application that centralizes employee and leave information. Authorized users sign in with a company email address, view a summary of leave activity on the dashboard, and manage records through a browser interface. Data is stored in a PostgreSQL database and exchanged between the interface and the server through a session-authenticated API.

## Objectives

### General Objective

To develop a web-based system that organizes and simplifies the management of employee leave records.

### Specific Objectives

1. To provide secure access through user registration, login, and logout.
2. To maintain employee records, including leave credits and employment status.
3. To record, update, and monitor employee leave requests.
4. To present a summary of employees and leave requests on a dashboard.
5. To preserve leave history, including deleted requests, for later reference.
6. To allow users to find an employee's leave history quickly by name or employee ID.

## Features

| Module | Description |
| --- | --- |
| Authentication | Registration restricted to `@asiaprobutuan.com` email addresses, login, and logout |
| Dashboard | Totals for employees and for pending, approved, and deleted leaves, with recent leave requests |
| Employees | Add, view, update, and remove employee records |
| Manage Leaves | View, update, and delete leave requests |
| Request Leave | File a leave request for an employee |
| Terminated Leaves | View deleted leave requests and overall leave history |
| Terminated Employees | View, restore, or permanently delete removed employees |
| Employee History | Search for an employee by name or ID and view their leave records |

## Technologies and Tools Used

| Category | Technology |
| --- | --- |
| Backend language | PHP 8.3 |
| Backend framework | Laravel 12 |
| Authentication | Laravel Sanctum 4 (session-based) |
| Frontend | Blade, HTML, CSS, JavaScript |
| Database | PostgreSQL |
| Database management | pgAdmin 4 |
| Asset bundling | Vite, Node.js, npm |
| PHP dependency management | Composer |
| Local development environment | Laragon |
| Code editor | Visual Studio Code |
| Version control | Git and GitHub |

## Installation and Setup

These instructions are written for Windows and use PowerShell.

### Step 1: Install the Required Software

| Software | Notes |
| --- | --- |
| [Git](https://git-scm.com/downloads) | Used to download the repository |
| [Laragon](https://laragon.org/) | Provides PHP and Composer; PHP 8.2 or later is required |
| [Node.js](https://nodejs.org/) | Install the current LTS version; npm is included |
| [PostgreSQL](https://www.postgresql.org/download/windows/) | Select pgAdmin 4 during installation and keep a record of the password you set for the `postgres` user |

After installing Laragon, add PHP and Composer to the system path: open the Laragon menu and select **Tools > Path > Add Laragon to Path**. Close and reopen all terminals afterward.

Verify the installation:

```powershell
git --version
php -v
composer --version
node -v
npm.cmd -v
```

Each command should print a version number.

### Step 2: Enable the PostgreSQL Extensions for PHP

1. Run `php --ini` to find the location of the loaded `php.ini` file.
2. Open that file and remove the semicolon (`;`) at the beginning of these lines:

   ```ini
   extension=pdo_pgsql
   extension=pgsql
   ```

3. Save the file, open a new terminal, and verify:

   ```powershell
   php -m | findstr pgsql
   ```

   Both `pdo_pgsql` and `pgsql` should be listed.

### Step 3: Clone the Repository

```powershell
cd C:\
git clone https://github.com/Wakkzz12/employee-leave-tracker.git employee-leave-tracker
cd employee-leave-tracker
```

Run all remaining commands from the `employee-leave-tracker` folder.

### Step 4: Install the Dependencies

```powershell
composer install
npm.cmd install
```

### Step 5: Create the Database

1. Open **pgAdmin 4** and connect to the PostgreSQL server.
2. Right-click **Databases** and select **Create > Database**.
3. Enter `employee_leave_tracker` as the database name and click **Save**.

### Step 6: Configure the Environment File

Create the `.env` file from the provided example:

```powershell
copy .env.example .env
```

Open `.env` and set the database values to match your PostgreSQL installation:

```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=employee_leave_tracker
DB_USERNAME=postgres
DB_PASSWORD=your_postgresql_password
```

The `.env` file contains private credentials and must not be committed to the repository.

### Step 7: Generate the Application Key

```powershell
php artisan key:generate
```

### Step 8: Create the Database Tables

```powershell
php artisan config:clear
php artisan migrate --seed
```

This creates the tables, a demo account, and 10 sample employees. Use it with the new, empty database created in Step 5.

### Step 9: Build the Frontend Assets

```powershell
npm.cmd run build
```

## Running the Application

1. Confirm that the PostgreSQL service is running. It can be checked in the Windows **Services** application.
2. Open a terminal in the project folder and start the server:

   ```powershell
   php artisan serve
   ```

3. Open <http://127.0.0.1:8000> in a web browser. Use this address rather than `localhost`.
4. To stop the server, press `Ctrl + C` in the terminal.

Steps 1 to 9 of the installation are only required once. For later use, only the steps in this section are needed.

When modifying frontend files managed by Vite, run `npm.cmd run dev` in a second terminal while the server is running.

## Using the Application

### Register and Log In

To sign in immediately, use the demo account created in Step 8:

- **Email:** `admin@asiaprobutuan.com`
- **Password:** `password123`

This account is for local demonstration only. To create your own account instead:

1. On the login page, click **Register here**.
2. Enter your name, an email address ending in `@asiaprobutuan.com`, and a password of at least 8 characters. Enter the password again to confirm it.
3. Submit the form. The login page appears after successful registration.
4. Enter your email address and password, then click **Sign In**. The dashboard opens.

### Manage Employees

1. Select **Employees** to view, add, or update employee records.
2. Removed employees appear under **Terminated Employees**, where they can be restored or permanently deleted.

### Manage Leave Requests

1. Select **Request Leave**, choose an employee, complete the leave details, and submit the request.
2. Select **Manage Leaves** to review, update, or delete requests.
3. Select **Terminated Leaves** to view deleted requests and the overall leave history.

### View an Employee's Leave History

1. Select **Employee History**.
2. Type at least two characters of the employee's name or ID.
3. Select the employee from the results to view their leave records.

### Log Out

Click **Logout** at the upper right of the page and confirm.

## Project Structure

```text
employee-leave-tracker/
|-- app/                 Application code, including controllers and models
|-- bootstrap/           Framework startup and middleware configuration
|-- config/              Application configuration
|-- database/            Migrations, factories, and seeders
|-- public/              Web entry point and publicly served files
|-- resources/           Blade views and frontend source files
|-- routes/              Web and API route definitions
|-- storage/             Logs, sessions, and generated files
|-- tests/               Automated tests
|-- .env.example         Environment configuration template
|-- composer.json        PHP dependencies
|-- package.json         JavaScript dependencies
`-- vite.config.js       Vite configuration
```

## Troubleshooting

| Problem | Solution |
| --- | --- |
| `php` or `composer` is not recognized | Add Laragon to the system path as described in Step 1, then reopen the terminal. |
| `could not find driver` | Enable the PostgreSQL extensions as described in Step 2, then restart the server. |
| `password authentication failed` | Correct `DB_USERNAME` and `DB_PASSWORD` in `.env`, then run `php artisan config:clear`. |
| `database "employee_leave_tracker" does not exist` | Create the database as described in Step 5. |
| `No application encryption key has been specified` | Run `php artisan key:generate`. |
| `Vite manifest not found` | Run `npm.cmd run build`. |
| `Session store not set on request` | Open the application at `http://127.0.0.1:8000` and confirm that this address is listed in `SANCTUM_STATEFUL_DOMAINS` in `.env`. |
| Changes to `.env` have no effect | Run `php artisan optimize:clear` and restart the server. |

## Group Members and Contributions

| Name | Role | Contributions |
| --- | --- | --- |
| Joaquin Emmanuel Cabelin | System Developer (Frontend and Backend) | Developed the system; prepared the transcript and document concepts |
| Paul John Inso | Recorder and Documentarist | Prepared the project documentation |
| Richard Salomon | Recorder and Documentarist | Prepared the project documentation |

---

Developed in partial fulfillment of the requirements for IT101 Human Computer Interaction (AIDL1), Caraga State University, 1st Semester, Academic Year 2026-2027.