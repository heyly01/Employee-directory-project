
<?php

require_once("config.php");

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    response(false, "Method not allowed", null, 405);
}

$employees = getEmployees();

response(true, "Employees fetched successfully", $employees);

?>
