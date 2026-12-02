// ==========================================
// ONLINE EXAM REGISTRATION SYSTEM
// FINAL FRONTEND JAVASCRIPT
// ==========================================


// ==========================================
// STUDENT REGISTRATION
// ==========================================

const registerForm =
    document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();

            const name =
                document.getElementById("name").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const phone =
                document.getElementById("phone").value.trim();

            const course =
                document.getElementById("course").value;

            const password =
                document.getElementById("password").value;

            const confirmPassword =
                document.getElementById("confirmPassword").value;


            // ==========================================
            // VALIDATION
            // ==========================================

            if (name === "") {

                alert("Please enter your name.");
                return;

            }


            if (email === "") {

                alert("Please enter your email.");
                return;

            }


            if (phone === "") {

                alert("Please enter your phone number.");
                return;

            }


            if (course === "") {

                alert("Please select your course.");
                return;

            }


            // EMAIL VALIDATION

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                alert(
                    "Please enter a valid email address."
                );

                return;

            }


            // PHONE VALIDATION

            const phonePattern =
                /^[0-9]{10}$/;

            if (!phonePattern.test(phone)) {

                alert(
                    "Please enter a valid 10-digit phone number."
                );

                return;

            }


            // PASSWORD VALIDATION

            if (password.length < 6) {

                alert(
                    "Password must contain at least 6 characters."
                );

                return;

            }


            // CONFIRM PASSWORD

            if (password !== confirmPassword) {

                alert(
                    "Passwords do not match!"
                );

                return;

            }


            // ==========================================
            // CREATE STUDENT OBJECT
            // ==========================================

            const student = {

                name: name,
                email: email,
                phone: phone,
                course: course,
                password: password

            };


            // ==========================================
            // SEND DATA TO SPRING BOOT
            // ==========================================

            try {

                const response =
                    await fetch(
                        "http://localhost:8080/api/students/register",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(student)
                        }
                    );


              if (response.ok) {

    alert(
        "Registration successful!"
    );

    window.location.href =
        "login.html";

}

else if (response.status === 409) {

    const message =
        await response.text();

    alert(
        message ||
        "Email already registered. Please login."
    );

}

else {

    alert(
        "Registration failed. Please try again."
    );

}
            }

            catch (error) {

                console.error(
                    "Registration Error:",
                    error
                );

                alert(
                    "Cannot connect to the server.\n\n" +
                    "Please make sure Spring Boot is running."
                );

            }

        }
    );

}


// ==========================================
// STUDENT LOGIN
// ==========================================

const loginForm =
    document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            const email =
                document.getElementById(
                    "loginEmail"
                ).value.trim();

            const password =
                document.getElementById(
                    "loginPassword"
                ).value;


            // ==========================================
            // LOGIN VALIDATION
            // ==========================================

            if (email === "") {

                alert(
                    "Please enter your email."
                );

                return;

            }


            if (password === "") {

                alert(
                    "Please enter your password."
                );

                return;

            }


            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                alert(
                    "Please enter a valid email address."
                );

                return;

            }


            // ==========================================
            // LOGIN DATA
            // ==========================================

            const loginData = {

                email: email,
                password: password

            };


            // ==========================================
            // SEND LOGIN REQUEST
            // ==========================================

            try {

                const response =
                    await fetch(
                        "http://localhost:8080/api/students/login",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(
                                    loginData
                                )
                        }
                    );


                // ==========================================
                // LOGIN SUCCESS
                // ==========================================

                if (response.ok) {

                    const student =
                        await response.json();


                    // Store student information

                    localStorage.setItem(
                        "studentId",
                        student.id
                    );

                    localStorage.setItem(
                        "studentName",
                        student.name
                    );

                    localStorage.setItem(
                        "studentEmail",
                        student.email
                    );

                    localStorage.setItem(
                        "studentCourse",
                        student.course
                    );


                    alert(
                        "Login successful!"
                    );


                    window.location.href =
                        "dashboard.html";

                }


                // ==========================================
                // LOGIN FAILED
                // ==========================================

                else {

                    alert(
                        "Invalid email or password!"
                    );

                }

            }

            catch (error) {

                console.error(
                    "Login Error:",
                    error
                );

                alert(
                    "Cannot connect to the server.\n\n" +
                    "Please make sure Spring Boot is running."
                );

            }

        }
    );

}


// ==========================================
// LOAD AVAILABLE EXAMS
// ==========================================

const examContainer =
    document.getElementById(
        "examContainer"
    );

if (examContainer) {

    loadExams();

}


async function loadExams() {

    try {

        const response =
            await fetch(
                "http://localhost:8080/api/exams"
            );


        if (!response.ok) {

            throw new Error(
                "Failed to load exams"
            );

        }


        const exams =
            await response.json();


        examContainer.innerHTML =
            "";


        if (exams.length === 0) {

            examContainer.innerHTML =
                "<p>No examinations available.</p>";

            return;

        }


        exams.forEach(
            function (exam) {

                const examCard =
                    document.createElement(
                        "div"
                    );

                examCard.className =
                    "exam-card";


                examCard.innerHTML = `

                    <h3>
                        ${exam.examName}
                    </h3>

                    <p>
                        <strong>Subject:</strong>
                        ${exam.subject}
                    </p>

                    <p>
                        <strong>Date:</strong>
                        ${exam.examDate}
                    </p>

                    <p>
                        <strong>Time:</strong>
                        ${exam.examTime}
                    </p>

                    <p>
                        <strong>Duration:</strong>
                        ${exam.duration}
                    </p>

                    <p>
                        <strong>Venue:</strong>
                        ${exam.venue}
                    </p>

                    <a
                        href="exam-registration.html?id=${exam.id}"
                        class="btn">
                        Register
                    </a>

                `;


                examContainer.appendChild(
                    examCard
                );

            }
        );

    }

    catch (error) {

        console.error(
            "Exam Loading Error:",
            error
        );


        examContainer.innerHTML = `

            <p>
                Unable to load examinations.
            </p>

            <p>
                Please make sure Spring Boot is running.
            </p>

        `;

    }

}


// ==========================================
// EXAM REGISTRATION
// ==========================================

const examRegistrationForm =
    document.getElementById(
        "examRegistrationForm"
    );

if (examRegistrationForm) {

    loadExamRegistrationDetails();


    examRegistrationForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            // ==========================================
            // GET LOGGED-IN STUDENT
            // ==========================================

            const studentId =
                localStorage.getItem(
                    "studentId"
                );

            const studentName =
                localStorage.getItem(
                    "studentName"
                );

            const studentEmail =
                localStorage.getItem(
                    "studentEmail"
                );


            // ==========================================
            // CHECK LOGIN
            // ==========================================

            if (!studentId) {

                alert(
                    "Please login before registering for an exam."
                );

                window.location.href =
                    "login.html";

                return;

            }


            // ==========================================
            // GET EXAM ID FROM URL
            // ==========================================

            const urlParams =
                new URLSearchParams(
                    window.location.search
                );

            const examId =
                urlParams.get("id");


            if (!examId) {

                alert(
                    "Exam information not found."
                );

                return;

            }


            // ==========================================
            // GET SEMESTER
            // ==========================================

            const semester =
                document.getElementById(
                    "semester"
                ).value;


            if (!semester) {

                alert(
                    "Please select your semester."
                );

                return;

            }


            // ==========================================
            // GET EXAM DETAILS
            // ==========================================

            let examName = "";
            let subject = "";


            const examSelect =
                document.getElementById(
                    "exam"
                );


            if (examSelect) {

                const selectedOption =
                    examSelect.options[
                        examSelect.selectedIndex
                    ];


                if (selectedOption) {

                    examName =
                        selectedOption.dataset.examName ||
                        "";

                    subject =
                        selectedOption.dataset.subject ||
                        "";

                }

            }


            // ==========================================
            // CREATE REGISTRATION OBJECT
            // ==========================================

            const registration = {

                studentId:
                    Number(studentId),

                examId:
                    Number(examId),

                studentName:
                    studentName,

                studentEmail:
                    studentEmail,

                examName:
                    examName,

                subject:
                    subject,

                semester:
                    semester,

                registrationDate:
                    new Date()
                        .toISOString()
                        .split("T")[0]

            };


            // ==========================================
            // SEND REGISTRATION TO SPRING BOOT
            // ==========================================

            try {

                const response =
                    await fetch(
                        "http://localhost:8080/api/registrations",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(
                                    registration
                                )
                        }
                    );


                // ==========================================
                // REGISTRATION SUCCESS
                // ==========================================

                if (response.ok) {

                    alert(
                        "Exam registration successful!"
                    );

                    window.location.href =
                        "my-exams.html";

                    return;

                }


                // ==========================================
                // DUPLICATE REGISTRATION
                // ==========================================

                if (response.status === 409) {

                    const message =
                        await response.text();

                    alert(
                        message ||
                        "You have already registered for this examination."
                    );

                    return;

                }


                // ==========================================
                // OTHER SERVER ERROR
                // ==========================================

                alert(
                    "Exam registration failed. Please try again."
                );

            }

            catch (error) {

                console.error(
                    "Exam Registration Error:",
                    error
                );

                alert(
                    "Cannot connect to the server.\n\n" +
                    "Please make sure Spring Boot is running."
                );

            }

        }
    );

}


// ==========================================
// LOAD EXAM DETAILS FOR REGISTRATION PAGE
// ==========================================

async function loadExamRegistrationDetails() {

    const examSelect =
        document.getElementById(
            "exam"
        );


    if (!examSelect) {

        return;

    }


    // ==========================================
    // GET EXAM ID
    // ==========================================

    const urlParams =
        new URLSearchParams(
            window.location.search
        );

    const examId =
        urlParams.get("id");


    // ==========================================
    // DISPLAY STUDENT INFORMATION
    // ==========================================

    const studentName =
        localStorage.getItem(
            "studentName"
        );

    const studentId =
        localStorage.getItem(
            "studentId"
        );


    const nameField =
        document.getElementById(
            "studentName"
        );

    const idField =
        document.getElementById(
            "studentId"
        );


    if (nameField) {

        nameField.value =
            studentName || "";

    }


    if (idField) {

        idField.value =
            studentId || "";

    }


    // ==========================================
    // CHECK EXAM ID
    // ==========================================

    if (!examId) {

        examSelect.innerHTML = `

            <option value="">
                No examination selected
            </option>

        `;

        return;

    }


    // ==========================================
    // LOAD EXAM FROM BACKEND
    // ==========================================

    try {

        const response =
            await fetch(
                `http://localhost:8080/api/exams/${examId}`
            );


        if (!response.ok) {

            throw new Error(
                "Exam not found"
            );

        }


        const exam =
            await response.json();


        examSelect.innerHTML = `

            <option
                value="${exam.id}"
                data-exam-name="${exam.examName}"
                data-subject="${exam.subject}"
                selected>

                ${exam.examName} -
                ${exam.subject}

            </option>

        `;

    }

    catch (error) {

        console.error(
            "Exam Details Error:",
            error
        );


        examSelect.innerHTML = `

            <option value="">
                Unable to load examination
            </option>

        `;

    }

}


// ==========================================
// LOAD MY REGISTERED EXAMS
// ==========================================

const myExamsTableBody =
    document.getElementById(
        "myExamsTableBody"
    );

if (myExamsTableBody) {

    loadMyExams();

}


async function loadMyExams() {

    const studentId =
        localStorage.getItem(
            "studentId"
        );


    // ==========================================
    // CHECK LOGIN
    // ==========================================

    if (!studentId) {

        alert(
            "Please login before viewing your exams."
        );

        window.location.href =
            "login.html";

        return;

    }


    try {

        const registrationResponse =
            await fetch(
                `http://localhost:8080/api/registrations/student/${studentId}`
            );


        if (!registrationResponse.ok) {

            throw new Error(
                "Unable to load registrations"
            );

        }


        const registrations =
            await registrationResponse.json();


        myExamsTableBody.innerHTML =
            "";


        if (registrations.length === 0) {

            myExamsTableBody.innerHTML = `

                <tr>

                    <td
                        colspan="5"
                        style="text-align:center;"
                    >

                        You have not registered
                        for any examinations yet.

                    </td>

                </tr>

            `;

            return;

        }


        // ==========================================
        // LOAD EACH REGISTERED EXAM
        // ==========================================

        for (
            const registration
            of registrations
        ) {

            try {

                const examResponse =
                    await fetch(
                        `http://localhost:8080/api/exams/${registration.examId}`
                    );


                if (!examResponse.ok) {

                    continue;

                }


                const exam =
                    await examResponse.json();


                let formattedDate =
                    exam.examDate;


                if (exam.examDate) {

                    const date =
                        new Date(
                            exam.examDate
                        );

                    formattedDate =
                        date.toLocaleDateString(
                            "en-GB"
                        );

                }


                const row =
                    document.createElement(
                        "tr"
                    );


                row.innerHTML = `

                    <td>
                        ${exam.examName}
                    </td>

                    <td>
                        ${formattedDate}
                    </td>

                    <td>
                        ${exam.duration}
                    </td>

                    <td>

                        <span class="status">
                            Registered
                        </span>

                    </td>

                    <td>

                        <a
                            href="admit-card.html?registrationId=${registration.id}"
                            class="table-button"
                        >
                            View Admit Card
                        </a>

                    </td>

                `;


                myExamsTableBody.appendChild(
                    row
                );

            }

            catch (error) {

                console.error(
                    "Exam Details Error:",
                    error
                );

            }

        }

    }

    catch (error) {

        console.error(
            "My Exams Error:",
            error
        );


        myExamsTableBody.innerHTML = `

            <tr>

                <td
                    colspan="5"
                    style="text-align:center;"
                >

                    Unable to load your
                    registered examinations.

                    <br><br>

                    Please make sure
                    Spring Boot is running.

                </td>

            </tr>

        `;

    }

}


// ==========================================
// LOAD ADMIT CARD
// ==========================================

const admitCard =
    document.querySelector(
        ".admit-card"
    );

if (admitCard) {

    loadAdmitCard();

}


async function loadAdmitCard() {

    const urlParams =
        new URLSearchParams(
            window.location.search
        );


    const registrationId =
        urlParams.get(
            "registrationId"
        );


    // ==========================================
    // CHECK REGISTRATION ID
    // ==========================================

    if (!registrationId) {

        alert(
            "Registration information not found."
        );

        window.location.href =
            "my-exams.html";

        return;

    }


    try {

        // ==========================================
        // GET REGISTRATION
        // ==========================================

        const registrationResponse =
            await fetch(
                `http://localhost:8080/api/registrations/${registrationId}`
            );


        if (!registrationResponse.ok) {

            throw new Error(
                "Registration not found"
            );

        }


        const registration =
            await registrationResponse.json();


        // ==========================================
        // GET EXAM
        // ==========================================

        const examResponse =
            await fetch(
                `http://localhost:8080/api/exams/${registration.examId}`
            );


        if (!examResponse.ok) {

            throw new Error(
                "Exam details not found"
            );

        }


        const exam =
            await examResponse.json();


        // ==========================================
        // GET STUDENT INFORMATION
        // ==========================================

        const studentName =
            localStorage.getItem(
                "studentName"
            );

        const studentEmail =
            localStorage.getItem(
                "studentEmail"
            );

        const studentCourse =
            localStorage.getItem(
                "studentCourse"
            );

        const studentId =
            localStorage.getItem(
                "studentId"
            );


        // ==========================================
        // DISPLAY STUDENT DETAILS
        // ==========================================

        const studentNameElement =
            document.getElementById(
                "studentName"
            );

        if (studentNameElement) {

            studentNameElement.textContent =
                studentName ||
                registration.studentName;

        }


        const studentIdElement =
            document.getElementById(
                "studentId"
            );

        if (studentIdElement) {

            studentIdElement.textContent =
                studentId ||
                registration.studentId;

        }


        const studentEmailElement =
            document.getElementById(
                "studentEmail"
            );

        if (studentEmailElement) {

            studentEmailElement.textContent =
                studentEmail ||
                registration.studentEmail;

        }


        const studentCourseElement =
            document.getElementById(
                "studentCourse"
            );

        if (studentCourseElement) {

            studentCourseElement.textContent =
                studentCourse ||
                "B.Tech";

        }


        // ==========================================
        // DISPLAY SEMESTER
        // ==========================================

        const semesterElement =
            document.getElementById(
                "semester"
            );

        if (semesterElement) {

            semesterElement.textContent =
                registration.semester ||
                "Not available";

        }


        // ==========================================
        // DISPLAY EXAM DETAILS
        // ==========================================

        const examNameElement =
            document.getElementById(
                "examName"
            );

        if (examNameElement) {

            examNameElement.textContent =
                exam.examName;

        }


        const subjectElement =
            document.getElementById(
                "subject"
            );

        if (subjectElement) {

            subjectElement.textContent =
                exam.subject;

        }


        // ==========================================
        // FORMAT EXAM DATE
        // ==========================================

        let formattedDate =
            exam.examDate;


        if (exam.examDate) {

            const date =
                new Date(
                    exam.examDate
                );

            formattedDate =
                date.toLocaleDateString(
                    "en-GB"
                );

        }


        const examDateElement =
            document.getElementById(
                "examDate"
            );

        if (examDateElement) {

            examDateElement.textContent =
                formattedDate;

        }


        // ==========================================
        // DISPLAY TIME
        // ==========================================

        const examTimeElement =
            document.getElementById(
                "examTime"
            );

        if (examTimeElement) {

            examTimeElement.textContent =
                exam.examTime;

        }


        // ==========================================
        // DISPLAY DURATION
        // ==========================================

        const durationElement =
            document.getElementById(
                "duration"
            );

        if (durationElement) {

            durationElement.textContent =
                exam.duration;

        }


        // ==========================================
        // DISPLAY VENUE
        // ==========================================

        const venueElement =
            document.getElementById(
                "venue"
            );

        if (venueElement) {

            venueElement.textContent =
                exam.venue;

        }


        // ==========================================
        // DISPLAY REGISTRATION DATE
        // ==========================================

        let registrationDate =
            registration.registrationDate;


        if (registration.registrationDate) {

            const date =
                new Date(
                    registration.registrationDate
                );

            registrationDate =
                date.toLocaleDateString(
                    "en-GB"
                );

        }


        const registrationDateElement =
            document.getElementById(
                "registrationDate"
            );

        if (registrationDateElement) {

            registrationDateElement.textContent =
                registrationDate;

        }

    }

    catch (error) {

        console.error(
            "Admit Card Error:",
            error
        );


        alert(
            "Unable to load admit card."
        );


        window.location.href =
            "my-exams.html";

    }

}


// ==========================================
// LOAD STUDENT PROFILE
// ==========================================

const profileCard =
    document.querySelector(
        ".profile-card"
    );

if (profileCard) {

    loadStudentProfile();

}


async function loadStudentProfile() {

    const studentId =
        localStorage.getItem(
            "studentId"
        );


    // ==========================================
    // CHECK LOGIN
    // ==========================================

    if (!studentId) {

        alert(
            "Please login to view your profile."
        );

        window.location.href =
            "login.html";

        return;

    }


    try {

        const response =
            await fetch(
                `http://localhost:8080/api/students/${studentId}`
            );


        if (!response.ok) {

            throw new Error(
                "Student not found"
            );

        }


        const student =
            await response.json();


        // ==========================================
        // DISPLAY PROFILE
        // ==========================================

        const profileStudentId =
            document.getElementById(
                "profileStudentId"
            );

        if (profileStudentId) {

            profileStudentId.textContent =
                student.id;

        }


        const profileName =
            document.getElementById(
                "profileName"
            );

        if (profileName) {

            profileName.textContent =
                student.name;

        }


        const profileEmail =
            document.getElementById(
                "profileEmail"
            );

        if (profileEmail) {

            profileEmail.textContent =
                student.email;

        }


        const profilePhone =
            document.getElementById(
                "profilePhone"
            );

        if (profilePhone) {

            profilePhone.textContent =
                student.phone;

        }


        const profileCourse =
            document.getElementById(
                "profileCourse"
            );

        if (profileCourse) {

            profileCourse.textContent =
                student.course;

        }

    }

    catch (error) {

        console.error(
            "Profile Loading Error:",
            error
        );


        // ==========================================
        // FALLBACK TO LOCAL STORAGE
        // ==========================================

        const profileStudentId =
            document.getElementById(
                "profileStudentId"
            );

        if (profileStudentId) {

            profileStudentId.textContent =
                localStorage.getItem(
                    "studentId"
                ) ||
                "Not available";

        }


        const profileName =
            document.getElementById(
                "profileName"
            );

        if (profileName) {

            profileName.textContent =
                localStorage.getItem(
                    "studentName"
                ) ||
                "Not available";

        }


        const profileEmail =
            document.getElementById(
                "profileEmail"
            );

        if (profileEmail) {

            profileEmail.textContent =
                localStorage.getItem(
                    "studentEmail"
                ) ||
                "Not available";

        }


        const profileCourse =
            document.getElementById(
                "profileCourse"
            );

        if (profileCourse) {

            profileCourse.textContent =
                localStorage.getItem(
                    "studentCourse"
                ) ||
                "Not available";

        }


        const profilePhone =
            document.getElementById(
                "profilePhone"
            );

        if (profilePhone) {

            profilePhone.textContent =
                "Not available";

        }

    }

}


// ==========================================
// PRINT ADMIT CARD
// ==========================================

function printAdmitCard() {

    window.print();

}


// ==========================================
// LOGOUT
// ==========================================

function logout() {

    localStorage.removeItem(
        "studentId"
    );

    localStorage.removeItem(
        "studentName"
    );

    localStorage.removeItem(
        "studentEmail"
    );

    localStorage.removeItem(
        "studentCourse"
    );


    alert(
        "You have been logged out successfully."
    );


    window.location.href =
        "login.html";

}