<?php

require_once("config.php");

if ($_SERVER["REQUEST_METHOD"] !== "PUT") {
    response(false, "method not allowed", null, 405);

}

$data = getRequestData();

$id = filter_var($data["id"] ?? null, FILTER_VALIDATE_INT);


if (!$id) {
    response(false, "Valid employee Id is required", null, 400);
}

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
    response(false, "All required fields must be filled", null, 400);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    response(false, "Invalid email address", null, 400);
}

if (!is_array($skills)) {
    response(false, "Skills must be an array", null, 400);
}

$employees = getEmployees();

$found = false;

foreach ($employees as $index => $emp) {
    if (strtolower($emp["email"]) === strtolower($email) && $emp["id"] !== $id) {
        response(false, "Email already exists for another employee", null, 400);
    }

    if ($emp["id"] === $id) {
        $employees[$index] = [
            "id" => $id,
            "name" => $name,
            "email" => $email,
            "phone" => $phone,
            "department" => $department,
            "designation" => $designation,
            "location" => $location,
            "joined" => $joined,
            "skills" => array_values($skills),
            "bio" => $bio,
        ];


        $found = true;
        break;
    }
}

if (!$found) {
    response(false, "employee not found", null, 404);
}

if (saveEmployee($employees)) {
    response(true, "employee updated successfully", $employees[$index]);
}

response(false, "failed to update employee", null, 500);

?>