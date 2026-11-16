$(document).ready(function () {

    let employeesData = [];
    $.ajax({
        url: "php/employees.php",
        method: "GET",
        dataType: "json",

        success: function (employees) {
            employeesData = employees;
            displayEmployees(employeesData);
        },
        error: function () {
            $("#employee-list").html("<p>Unable to load employees.</p>");
        }
    });

    function displayEmployees(employees) {

        let output = "";
        $.each(employees, function (index, employee) {
            let initials = employee.name
                .split(" ")
                .map(word => word[0])
                .join("");
            output += `
                <div class="employee-card">
                    <div class="employee-header">
                        <div class="profile">
                            ${initials}
                        </div>

                        <div class="employee-info">
                            <h3>${employee.name}</h3>
                            <p>${employee.designation}</p>
                        </div>

                        <span class="department-badge">
                            ${employee.department}
                        </span>
                    </div>

                    <button class="details-btn" data-id="${employee.id}">
                        View Details
                    </button>
                    
                    <div class="employee-details" id="details-${employee.id}" style="display:none;">

                        <h4>Employee Information</h4>

                        <div class="detail-item">
                            <strong>Email:</strong>
                            <span>${employee.email}</span>
                        </div>

                        <div class="detail-item">
                            <strong>Phone:</strong>
                            <span>${employee.phone}</span>
                        </div>

                        <div class="detail-item">
                            <strong>Location:</strong>
                            <span>${employee.location}</span>
                        </div>

                        <div class="detail-item">
                            <strong>Joining Date:</strong>
                            <span>${employee.joined}</span>
                        </div>

                        <div class="detail-item">
                            <strong>Skills:</strong>
                           <span class="skills-list">
                            ${employee.skills.map(skill => `<span class="skill-badge">${skill}</span>`).join("")}
                          </span>
                        </div>

                        <div class="detail-item">
                            <strong>About:</strong>
                            <span>${employee.bio}</span>
                        </div>

                    </div>
                </div>`;
        });

        $("#employee-list").html(
            output || "<p>No employees found.</p>"
        );

        $("#employee-count").text(employees.length + " Employees");
    }


    $("#employee-list").on("click", ".details-btn", function () {
        let employeeId = $(this).data("id");
        $("#details-" + employeeId).slideToggle();
    });


    function filterEmployees() {

        let searchValue = $("#searchEmployee").val().toLowerCase();
        let selectedDepartment = $("#departmentFilter").val();
        let filteredEmployees = employeesData.filter(function (employee) {

            let nameMatch = employee.name.toLowerCase().includes(searchValue);
            let roleMatch = employee.designation.toLowerCase().includes(searchValue);
            let emailMatch = employee.email.toLowerCase().includes(searchValue);
            let departmentMatch = selectedDepartment === "" || employee.department === selectedDepartment;
            return (nameMatch || roleMatch || emailMatch) && departmentMatch;
        });

        displayEmployees(filteredEmployees);
    }


    $("#searchEmployee").on("keyup", function () {
        filterEmployees();
    });

    $("#departmentFilter").on("change", function () {
        filterEmployees();
    });

    $("#gridView").on("click", function () {
        $("#employee-list").removeClass("list-view");
        $("#gridView").addClass("active");
        $("#listView").removeClass("active");

    });

    $("#listView").on("click", function () {
        $("#employee-list").addClass("list-view");
        $("#listView").addClass("active");
        $("#gridView").removeClass("active");

    });


});
