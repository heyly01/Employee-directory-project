<?php

header("Content-Type: application/json");
$employees = [

    [
        "id" => 101,
        "name" => "Helly Jain",
        "email" => "helly@company.com",
        "phone" => "9876543210",
        "department" => "IT",
        "designation" => "Software Developer",
        "location" => "Ahmedabad, Gujarat",
        "joined" => "January 2024",
        "skills" => ["PHP", "JavaScript", "MySQL", "HTML", "CSS"],
        "bio" => "Software developer focused on building web applications and backend solutions."
    ],

    [
        "id" => 102,
        "name" => "Priyanka Solanki",
        "email" => "priyanka@company.com",
        "phone" => "9876543211",
        "department" => "IT",
        "designation" => "Frontend Developer",
        "location" => "Surat, Gujarat",
        "joined" => "March 2023",
        "skills" => ["HTML", "CSS", "JavaScript", "jQuery", "Bootstrap"],
        "bio" => "Frontend developer passionate about creating responsive and user-friendly interfaces."
    ],

    [
        "id" => 103,
        "name" => "Dhyey Rathi",
        "email" => "dhyey@company.com",
        "phone" => "9876543212",
        "department" => "IT",
        "designation" => "Quality Tester",
        "location" => "Vadodara, Gujarat",
        "joined" => "June 2024",
        "skills" => ["Manual Testing", "Selenium", "Test Cases", "Bug Tracking"],
        "bio" => "Quality tester focused on software reliability and application testing."
    ],

    [
        "id" => 104,
        "name" => "Gnanda Antani",
        "email" => "gnanda@company.com",
        "phone" => "9876543213",
        "department" => "HR",
        "designation" => "HR Manager",
        "location" => "Rajkot, Gujarat",
        "joined" => "February 2022",
        "skills" => ["Recruitment", "Employee Relations", "HR Management"],
        "bio" => "HR professional responsible for recruitment and employee engagement."
    ],

    [
        "id" => 105,
        "name" => "Harsh Shah",
        "email" => "harsh@company.com",
        "phone" => "9876543214",
        "department" => "Finance",
        "designation" => "Accountant",
        "location" => "Gandhinagar, Gujarat",
        "joined" => "April 2023",
        "skills" => ["Accounting", "GST", "Tally", "Financial Reporting"],
        "bio" => "Finance professional specializing in accounting and financial management."
    ],

    [
        "id" => 106,
        "name" => "Jigar Agja",
        "email" => "jigar@company.com",
        "phone" => "9876543215",
        "department" => "Marketing",
        "designation" => "Marketing Executive",
        "location" => "Bhavnagar, Gujarat",
        "joined" => "September 2023",
        "skills" => ["Digital Marketing", "SEO", "Social Media", "Content Marketing"],
        "bio" => "Marketing executive focused on digital campaigns and brand promotion."
    ],

    [
        "id" => 107,
        "name" => "Parth Joshi",
        "email" => "parth@company.com",
        "phone" => "9876543216",
        "department" => "Marketing",
        "designation" => "Marketing Executive",
        "location" => "Anand, Gujarat",
        "joined" => "March 2025",
        "skills" => ["Google Ads", "SEO", "Email Marketing", "Analytics"],
        "bio" => "Marketing executive interested in online campaigns and audience engagement."
    ],


    [
        "id" => 108,
        "name" => "Bhoomi Patel",
        "email" => "bhoomi@company.com",
        "phone" => "9876743216",
        "department" => "Finance",
        "designation" => "Accountant",
        "location" => "Rajkot, Gujarat",
        "joined" => "March 2026",
        "skills" => ["Accounting", "GST", "Tally", "Financial Reporting"],
        "bio" => "Finance professional specializing in accounting and financial management."
    ],

];

echo json_encode($employees);

?>