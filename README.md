# Responsive Employee Directory

A responsive Employee Directory web application built using HTML5, CSS3, JavaScript, jQuery, PHP, and AJAX. It allows users to explore employee information, search employees, filter by department, and switch between Grid and List views.

## Technologies Used

- **HTML5** – Structure of the application.
- **CSS3** – Styling and responsive layouts.
- **JavaScript** – Application functionality.
- **jQuery** – DOM manipulation and event handling.
- **PHP** – Employee sample data.
- **AJAX** – Fetching employee records dynamically without reloading the page.

## Features

- Responsive employee directory layout.
- Dynamic employee data loading using jQuery AJAX.
- Employee search by name, designation, and email.
- Department-based filtering.
- Grid View and List View toggle.
- Employee profile avatars using name initials.
- Department badges.
- Expandable employee details.
- Employee contact information and joining dates.
- Employee skills displayed as badges.
- Responsive design for mobile, tablet, and desktop screens.

## Employee Information

The application contains seven sample employee records with information such as:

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
└── php/
    └── employees.php
```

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

The application uses jQuery AJAX to request employee information from:

```text
php/employees.php
```

The PHP file returns employee records in JSON format.

JavaScript processes the response and dynamically displays employee cards without refreshing the page.

## Responsive Design

The application uses CSS Grid, Flexbox, and media queries to support different screen sizes:

- Mobile devices
- Tablets
- Desktop screens

## Project Status

**In Progress**

The main employee directory interface, AJAX integration, search, department filtering, Grid/List views, employee details, and responsive layouts have been implemented.

Final testing and verification of all functionalities remain.
