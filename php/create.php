<?php
require_once("config.php");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    response(false, "Method not allowed", null, 405);
}

$data = getRequestData();

$name = trim($data["name"] ?? "");
$email = trim($data["email"] ?? "");
$phone = trim($data["phone"] ?? "");
$department = trim($data["department"] ?? "");
$designation = trim($data["designation"] ?? "");
$location = trim($data["location"] ?? "");
$joined = trim($data["joined"] ?? "");
$bio = trim($data["bio"] ?? "");
$skills = $data["skills"] ?? [];


if (
    $name === "" || $email === "" || $phone === "" || $department === "" ||
    $designation === "" || $location === "" || $joined === ""
) {
    response(false, "All fields are required", null, 400);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    response(false, "Invalid emaail format", null, 400);
}

if (!is_array($skills)) {
    response(false, "Skills must be an array", null, 400);
}

$employees = getEmployees();


foreach ($employees as $emp) {
    if (strtolower($emp["email"]) === strtolower($email)) {
        response(false, "Email already exists", null, 409);
    }
}



$ids = array_column($employees, "id");
$newId = empty($ids) ? 101 : max($ids) + 1;

$newEmp = [
    "id" => $newId,
    "name" => $name,
    "email" => $email,
    "phone" => $phone,
    "department" => $department,
    "designation" => $designation,
    "location" => $location,
    "joined" => $joined,
    "skills" => array_values($skills),
    "bio" => $bio
];


$employees[] = $newEmp;

if (saveEmployee($employees)) {
    response(true, "Employee added successfully", $newEmp, 201);

}


response(false, "Failed to save employee", null, 500);
?>