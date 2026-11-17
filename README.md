# Responsive Employee Directory

A responsive Employee Directory web application built using HTML5, CSS3, JavaScript, jQuery, PHP, JSON, and AJAX. The application allows users to manage and explore employee information through a dynamic interface without reloading the page.

## Technologies Used

- **HTML5** – Structure and semantic elements.
- **CSS3** – Styling, Flexbox, Grid, and responsive layouts.
- **JavaScript** – Application functionality and client-side operations.
- **jQuery** – DOM manipulation, event handling, and AJAX requests.
- **PHP** – Backend logic and employee data management.
- **JSON** – Stores employee records without requiring a MySQL database.
- **AJAX** – Communicates between the frontend and PHP backend without page reloads.

## Features

- Responsive employee directory for mobile, tablet, and desktop.
- Dynamic employee data loading using jQuery AJAX.
- Add Employee form opens when the Add Employee button is clicked.
- Employee registration with personal and professional information.
- Employee search by name, designation, and email.
- Department-based filtering.
- Sorting employees by name and joining date.
- Grid View and List View toggle.
- Employee profile avatars using name initials.
- Department and skill badges.
- Expandable employee details.
- Employee profile modal.
- Employee contact information and joining dates.
- Form validation and duplicate email checking.
- PHP backend endpoints for employee data operations.

## Employee Information

The application contains eight sample employee records with information such as:

- Employee ID
- Employee name
- Email address
- Phone number
- Department
- Designation
- Location
- Joining date
- Skills
- Biography

Employee locations include Ahmedabad, Surat, Vadodara, Rajkot, Gandhinagar, Bhavnagar, and Anand in Gujarat.

## Project Structure

```text
Employee-Directory/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── php/
│   ├── config.php
│   ├── employees.php
│   ├── create.php
│   ├── update.php
│   └── delete.php
│
└── data/
    └── employees.json
```

## PHP Backend Operations

The project uses PHP to manage employee records stored in a JSON file.

| File | HTTP Method | Operation |
|---|---|---|
| `employees.php` | GET | Retrieve employee records |
| `create.php` | POST | Add a new employee |
| `update.php` | PUT | Update an existing employee |
| `delete.php` | DELETE | Delete an employee |
| `config.php` | — | Shared configuration and helper functions |

## How to Run the Project

1. Open the project folder in VS Code.
2. Make sure PHP is installed.
3. Open the terminal in the project root directory.
4. Start the PHP development server:

```bash
php -S localhost:8000
```

5. Open your browser and visit:

```text
http://localhost:8000
```

6. Explore the employee directory and test its features.

## AJAX Implementation

The application uses jQuery AJAX to communicate with PHP endpoints.

Employee records are retrieved from:

```text
php/employees.php
```

The PHP backend reads employee information from:

```text
data/employees.json
```

The data is returned in JSON format, and JavaScript processes the response to dynamically display employee information without refreshing the page.

## Responsive Design

The application uses:

- CSS Grid for employee card layouts.
- Flexbox for alignment and layout management.
- Media queries for different screen sizes.
- Responsive form and employee card layouts.

The interface supports mobile devices, tablets, and desktop screens.

## Project Status

**In Progress**

The employee directory interface, responsive layouts, JSON-based sample data, PHP configuration, employee retrieval, and employee creation logic have been developed.

Search, department filtering, sorting, Grid/List views, employee details, and profile display have also been implemented.

Further testing and verification of the complete CRUD workflow (Create, Read, Update, Delete), including frontend and backend integration, are in progress.

## Future Improvements

- Integrate MySQL database using PHP.
- Improve backend validation and error handling.
- Add authentication and authorization.
- Improve employee management and data security.
