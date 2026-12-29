
function registerStudent(student, callback) {
    console.log("1. Student registered:", student.name);
    callback(student);
}

function assignClassAndTutor(student, callback) {
    student.className = "10th Grade";
    student.tutor = "Mr. Ravi";

    console.log("2. Student assigned to class and tutor");
    callback(student);
}

function addToSchedule(student, callback) {
    student.schedule = "Monday to Friday, 9 AM - 3 PM";

    console.log("3. Student added to class schedule");
    callback(student);
}

function trackGradesAndAttendance(student, callback) {
    student.grades = "A Grade";
    student.attendance = "95%";

    console.log("4. Grades and attendance tracked");
    callback(student);
}

function generateReportCard(student, callback) {
    student.reportCard = {
        grades: student.grades,
        attendance: student.attendance
    };

    console.log("5. Report card generated");
    callback(student);
}
function sendReportCard(student) {
    console.log("6. Report card sent to:", student.name);
    console.log(student.reportCard);
}
const student = {
    name: "Arun",
    id: 101
};

registerStudent(student, function(student) {
    assignClassAndTutor(student, function(student) {
        addToSchedule(student, function(student) {
            trackGradesAndAttendance(student, function(student) {
                generateReportCard(student, function(student) {
                    sendReportCard(student);
                });
            });
        });
    });
});