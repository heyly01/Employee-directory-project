<?php

require_once "config.php";

if ($_SERVER["REQUEST_METHOD"] !== "DELETE") {
    response(false, "method not allowed", null, 405);
}

$data = getRequestData();

$id = filter_var($data["id"] ?? null, FILTER_VALIDATE_INT);

if (!$id) {
    response(false, "valid employee id is required", null, 400);
}
$employees = getEmployees();

$filteredEmp = array_filter(
    $employees,
    function ($employee) use ($id) {
        return $employee["id"] !== $id;
    }
);

if (count($filteredEmp) === count($employees)) {
    response(false, "employee not found", null, 404);
}

$employees = array_values($filteredEmp);


if (saveEmployee($employees)) {
    response(true, "employee deleted successfully");
}

response(false, "failed to delete employee", null, 500);

?>