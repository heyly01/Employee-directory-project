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

                    <button class="profile-btn" data-id="${employee.id}">
                        View Profile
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


    $("#employee-list").on("click", ".profile-btn", function () {
        let employeeId = $(this).data("id");
        let employee = employeesData.find(function (emp) {
            return emp.id === employeeId;
        });

        if (!employee) {
            return;
        }


        let profile = `
    <div class="profile-header">
        <div class="profile">
            ${employee.name.split(" ").map(word => word[0]).join("")}
        </div>

        <h3>${employee.name}</h3>
        <p>${employee.designation}</p>
        <span class="department-badge">${employee.department}</span>
    </div>

    <div class="profile-information">

        <h4>Personal Information</h4>

        <p><strong>Employee ID:</strong> ${employee.id}</p>
        <p><strong>Full Name:</strong> ${employee.name}</p>

        <h4>Contact Information</h4>

        <p><strong>Email:</strong> ${employee.email}</p>
        <p><strong>Phone:</strong> ${employee.phone}</p>
        <p><strong>Location:</strong> ${employee.location}</p>

        <h4>Professional Information</h4>

        <p><strong>Designation:</strong> ${employee.designation}</p>
        <p><strong>Department:</strong> ${employee.department}</p>
        <p><strong>Joining Date:</strong> ${employee.joined}</p>

        <p><strong>Skills:</strong></p>

        <div class="skills-list">
            ${employee.skills.map(skill => `<span class="skill-badge">${skill}</span>`).join("")}
        </div>

        <p><strong>About:</strong></p>
        <p>${employee.bio}</p>

    </div>
`;


        $("#profileDetails").html(profile);
        $("#profileModal").css("display", "flex");
    });

    $("#profileClose").on("click", function () {
        $("#profileModal").hide();
    });

    $("#profileModal").on("click", function (event) {
        if (event.target === this) {
            $(this).hide();
        }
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

        let sortBy = $("#sortEmployees").val();
        let sortedEmployees = sortEmployees(filteredEmployees, sortBy);
        displayEmployees(sortedEmployees);
    }

    function sortEmployees(employees, sortBy) {
        let sortedEmployees = [...employees];
        if (sortBy === "name-asc") {
            sortedEmployees.sort(function (a, b) {
                return a.name.localeCompare(b.name);
            });
        } else if (sortBy === "name-desc") {
            sortedEmployees.sort(function (a, b) {
                return b.name.localeCompare(a.name);
            });

        } else if (sortBy === "date-new") {
            sortedEmployees.sort(function (a, b) {
                return new Date(b.joined) - new Date(a.joined);
            });
        } else if (sortBy === "date-old") {
            sortedEmployees.sort(function (a, b) {
                return new Date(a.joined) - new Date(b.joined);
            });
        }

        return sortedEmployees;
    }


    $("#searchEmployee").on("keyup", function () {
        filterEmployees();
    });

    $("#departmentFilter").on("change", function () {
        filterEmployees();
    });


    $("#sortEmployees").on("change", function () {
        filterEmployees();
    }
    );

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
