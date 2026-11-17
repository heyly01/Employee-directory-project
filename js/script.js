$(document).ready(function () {

    let employeesData = [];

    let currentView = "grid";

    //READ
    function loadEmployees() {

        $.ajax({
            url: "php/employees.php",
            method: "GET",
            dataType: "json",

            success: function (response) {
                if (response.success) {
                    employeesData = response.data;
                    filterEmployees();
                } else {
                    showMessage(response.message, "error");
                }
            },

            error: function () {
                $("#employee-list").html("<p>Unable to load employees.</p>");
            }
        });

    }

    $("#addEmployeeBtn").on("click", function () {
        $("#employeeForm")[0].reset();
        $("#employeeId").val("");

        $("#formHeading").text("Add New Employee");
        $("#saveBtn").text("Add Employee");
        // $("#cancelBtn").hide();
        $("#cancelBtn").prop("hidden", false);

        $(".form-section").slideDown();
    });


    $("#cancelBtn").on("click", function () {
        $(".form-section").slideUp();
    });


    //DISPLAY


    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];
        });
    }



    function displayEmployees(employees) {

        let output = "";
        $.each(employees, function (index, employee) {
            let initials = employee.name
                .split(" ")
                .map(word => word[0])
                .join("");


            let skills = employee.skills.map(function (skill) {
                return `<span class= "skill-badge">
                ${escapeHTML(skill)} </span>`;
            }).join("");

            output += `
                <div class="employee-card">
                    <div class="employee-header">
                        <div class="profile">
                            ${escapeHTML(initials)}
                        </div>

                        <div class="employee-info">
                            <h3>${escapeHTML(employee.name)}</h3>
                            <p>${escapeHTML(employee.designation)}</p>
                        </div>

                        <span class="department-badge">
                            ${escapeHTML(employee.department)}
                        </span>
                    </div>

                 
                    <div class="button-card">
                        <button type="button" class="details-btn" data-id="${employee.id}">Details</button>
                        <button type="button" class="profile-btn" data-id="${employee.id}">Profile</button>
                        <button type="button" class="edit-btn" data-id="${employee.id}">Edit</button>
                        <button type="button" class="delete-btn" data-id="${employee.id}">Delete</button>
                    </div>



                    <div class="employee-details" id="details-${employee.id}" hidden>

                        <h4>Employee Information</h4>

                        <p>
                            <strong>Email:</strong>
                            ${escapeHTML(employee.email)}
                        </p>

                        <p>
                            <strong>Phone:</strong>
                            ${escapeHTML(employee.phone)}
                        </p>

                        <p>
                            <strong>Location:</strong>
                            ${escapeHTML(employee.location)}
                        </p>

                        <p>
                            <strong>Joining Date:</strong>
                            ${escapeHTML(employee.joined)}
                        </p>

                        <p><strong>Skills:</strong></p>

                        <div class="skills-list">
                            ${skills}
                        </div>

                        <p>
                            <strong>About:</strong>
                            ${escapeHTML(employee.bio)}
                        </p>


                    </div>
                </div>`;
        });

        $("#employee-list").html(
            output || "<p>No employees found.</p>"
        );

        $("#employee-count").text(employees.length + " Employees");
        $("#employee-list").toggleClass("list-view", currentView === "list");
    }

    //CREATE
    $("#employeeForm").on("submit", function (event) {
        event.preventDefault();
        let employeeId = $("#employeeId").val();
        let employee = {
            name: $("#name").val().trim(),

            email: $("#email").val().trim(),
            phone: $("#phone").val().trim(),
            department: $("#department").val(),
            designation: $("#designation").val().trim(),
            location: $("#location").val().trim(),
            joined: $("#joined").val(),
            skills: $("#skills").val()
                .split(",")
                .map(skill => skill.trim())
                .filter(Boolean),

            bio: $("#bio").val().trim()
        };

        if (employeeId) {
            employee.id = Number(employeeId);
            updateEmployee(employee);
        } else {
            createEmployee(employee);
        }
    });


    function createEmployee(employee) {
        $.ajax({
            url: "php/create.php",
            method: "POST",
            contentType: "application/json",
            data: JSON.stringify(employee),
            dataType: "json",
            success: function (response) {
                if (response.success) {
                    showMessage(response.message, "success");
                    resetForm();
                    loadEmployees();
                } else {
                    showMessage(response.message, "error");
                }
            },

            error: function (xhr) {
                showMessage(xhr.responseJSON?.message || "Unable to add employee", "error");
            }
        });
    }

    //UPDATE
    function updateEmployee(employee) {
        $.ajax({
            url: "php/update.php",
            method: "PUT",
            contentType: "application/json",
            data: JSON.stringify(employee),
            dataType: "json",
            success: function (response) {
                if (response.success) {
                    showMessage(response.message, "success");
                    resetForm();
                    loadEmployees();

                } else {
                    showMessage(response.message, "error");
                }
            },

            error: function (xhr) {
                showMessage(xhr.responseJSON?.message || "Unable to update employee", "error");
            }
        });
    }

    //filling the form
    $("#employee-list").on("click", ".edit-btn", function () {

        let id = Number($(this).data("id"));
        let employee = employeesData.find(emp => emp.id === id);
        if (!employee) return;

        $(".form-section").slideDown();
        $("#employeeId").val(employee.id);
        $("#name").val(employee.name);
        $("#email").val(employee.email);
        $("#phone").val(employee.phone);
        $("#department").val(employee.department);
        $("#designation").val(employee.designation);
        $("#location").val(employee.location);
        $("#joined").val(employee.joined);
        $("#skills").val(employee.skills.join(", "));
        $("#bio").val(employee.bio);

        $("#formHeading").text("Edit Employee");
        $("#saveBtn").text("Update Employee");
        $("#cancelBtn").prop("hidden", false);

        $("html , body").animate({
            scrollTop: $(".form-section").offset().top
        }, 400);
    });


    //DELETE
    $("#employee-list").on("click", ".delete-btn", function () {
        let id = Number($(this).data("id"));
        let confirmed = confirm("are you sure you want to delete the record ?");
        if (!confirmed) return;

        $.ajax({
            url: "php/delete.php",
            method: "DELETE",
            contentType: "application/json",
            data: JSON.stringify({ id: id }),
            dataType: "json",
            success: function (response) {
                if (response.success) {
                    showMessage(response.message, "success");

                    loadEmployees();
                } else {
                    showMessage(response.message, "error");
                }
            },

            error: function (xhr) {
                showMessage(xhr.responseJSON?.message || "Unable to delete employee", "error");
            }
        });
    });


    //RESET
    function resetForm() {
        $("#employeeForm")[0].reset();
        $("#employeeId").val("");
        $("#formHeading").text("Add New Employee");
        $("#saveBtn").text("Add Employee");
        $("#cancelBtn").prop("hidden", false);
    }

    $("#cancelBtn").on("click", resetForm);


    function filterEmployees() {

        let searchValue = $("#searchEmployee").val().toLowerCase();
        let department = $("#departmentFilter").val();
        let filteredEmployees = employeesData.filter(function (employee) {

            let nameMatch = employee.name.toLowerCase().includes(searchValue);
            let roleMatch = employee.designation.toLowerCase().includes(searchValue);
            let emailMatch = employee.email.toLowerCase().includes(searchValue);
            let departmentMatch = department === "" || employee.department === department;
            return ((nameMatch || roleMatch || emailMatch) && departmentMatch);
        });

        let sortBy = $("#sortEmployees").val();
        let sortedEmployees = sortEmployees(filteredEmployees, sortBy);
        displayEmployees(sortedEmployees);
    }

    function sortEmployees(employees, sortBy) {
        let sorted = [...employees];
        if (sortBy === "name-asc") {
            sorted.sort(function (a, b) {
                return a.name.localeCompare(b.name);
            });
        } else if (sortBy === "name-desc") {
            sorted.sort(function (a, b) {
                return b.name.localeCompare(a.name);
            });

        } else if (sortBy === "date-new") {
            sorted.sort(function (a, b) {
                return new Date(b.joined) - new Date(a.joined);
            });
        } else if (sortBy === "date-old") {
            sorted.sort(function (a, b) {
                return new Date(a.joined) - new Date(b.joined);
            });
        }

        return sorted;
    }


    $("#searchEmployee").on("input", function () {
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

        currentView = "grid";
        $("#gridView").addClass("active");
        $("#listView").removeClass("active");
        $("#employee-list").removeClass("list-view");

    });

    $("#listView").on("click", function () {
        currentView = "list";

        $("#listView").addClass("active");
        $("#gridView").removeClass("active");
        $("#employee-list").addClass("list-view");

    });

    $("#employee-list").on("click", ".details-btn", function () {
        let id = Number($(this).data("id"));
        $("#details-" + id).stop(true, true).slideToggle();
    });


    $("#employee-list").on("click", ".profile-btn", function () {
        let employeeId = $(this).data("id");
        let employee = employeesData.find(function (emp) {
            return emp.id === employeeId;
        });


        $("#employee-list").toggleClass("list-view", currentView === "list");
        if (!employee) {
            return;
        }


        let profile = `
    <div class="profile-header">
        <div class="profile">
            ${escapeHTML(employee.name.split(" ").map(word => word[0]).join(""))}
        </div>

        <h3>${escapeHTML(employee.name)}</h3>
        <p>${escapeHTML(employee.designation)}</p>
        <span class="department-badge">${escapeHTML(employee.department)}</span>
    </div>

    <div class="profile-information">

        <h4>Personal Information</h4>

        <p><strong>Employee ID:</strong> ${escapeHTML(employee.id)}</p>
        <p><strong>Full Name:</strong> ${escapeHTML(employee.name)}</p>

        <h4>Contact Information</h4>

        <p><strong>Email:</strong> ${escapeHTML(employee.email)}</p>
        <p><strong>Phone:</strong> ${escapeHTML(employee.phone)}</p>
        <p><strong>Location:</strong> ${escapeHTML(employee.location)}</p>

        <h4>Professional Information</h4>

        <p><strong>Designation:</strong> ${escapeHTML(employee.designation)}</p>
        <p><strong>Department:</strong> ${escapeHTML(employee.department)}</p>
        <p><strong>Joining Date:</strong> ${escapeHTML(employee.joined)}</p>

        <p><strong>Skills:</strong></p>

        <div class="skills-list">
            

        ${employee.skills.map(skill =>
            `<span class="skill-badge">${escapeHTML(skill)}</span>`
        ).join("")}

        </div>

        <p><strong>About:</strong></p>
        <p>${escapeHTML(employee.bio)}</p>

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


    // function showMessage(message, type) {
    //     $("#message")
    //         .removeClass("success error")
    //         .addClass(type)
    //         .text(message);
    // }

    let messageTimeout;

    function showMessage(message, type) {
        const $msgBox = $("#message");

        $msgBox
            .removeClass("success error")
            .addClass(type)
            .text(message)
            .fadeIn();

        messageTimeout = setTimeout(function () {
            $msgBox.fadeOut();
        }, 5000);
    }

    loadEmployees();


});
