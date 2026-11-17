<?php

header("Content-Type: application/json");

$file = __DIR__ . "/../data/employees.json";

//reading from json file and returing data as php array
function getEmployees()
{
    global $file;

    if (!file_exists($file)) {
        return [];
    }

    $data = file_get_contents($file);

    $employees = json_decode($data, true);

    return is_array($employees) ? $employees : [];
}

//save employee data to json file
function saveEmployee($employees)
{
    global $file;

    $json = json_encode($employees, JSON_PRETTY_PRINT);

    return file_put_contents($file, $json, LOCK_EX) !== false;
}

//send Json response to frontend
function response($success, $message, $data = null, $status = 200)
{

    http_response_code($status);

    echo json_encode([
        "success" => $success,
        "message" => $message,
        "data" => $data
    ]);

    exit;

}


//reading data from request body
function getRequestData()
{
    $input = file_get_contents("php://input");
    $data = json_decode($input, true);
    return is_array($data) ? $data : [];
}

?>