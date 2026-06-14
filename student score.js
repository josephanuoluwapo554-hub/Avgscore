let studentRecords = [];

        function getGrade(avg) {
            if (avg >= 70) {
                return "A";
            } else if (avg >= 60) {
                return "B";
            } else if (avg >= 50) {
                return "C";
            } else if (avg >= 40) {
                return "D";
            } else {
                return "F";
            }
        }

        function getStatus(avg) {
            if (avg >= 50) {
                return "PASS";
            } else {
                return "FAIL";
            }
        }

        function displayRecords() {

            let tableContent = "";

            for (let i = 0; i < studentRecords.length; i++) {

                tableContent += `
                    <tr>
                        <td>${studentRecords[i].name}</td>
                        <td>${studentRecords[i].total}</td>
                        <td>${studentRecords[i].average}</td>
                        <td>${studentRecords[i].grade}</td>
                        <td>${studentRecords[i].status}</td>
                    </tr>
                `;
            }

            document.getElementById("tableBody").innerHTML = tableContent;

            document.getElementById("studentCount").innerText =
                studentRecords.length;
        }

        function analyzeResult() {

            let studentName =
                document.getElementById("studentName").value;

            let score1 =
                Number(document.getElementById("score1").value);

            let score2 =
                Number(document.getElementById("score2").value);

            let score3 =
                Number(document.getElementById("score3").value);

            let score4 =
                Number(document.getElementById("score4").value);

            let score5 =
                Number(document.getElementById("score5").value);

            if (studentName === "") {
                alert("Please enter a student name!");
                return;
            }

            let totalScore =
                score1 + score2 + score3 + score4 + score5;

            let averageScore = totalScore / 5;

            let grade = getGrade(averageScore);

            let status = getStatus(averageScore);

            let studentRecord = {
                name: studentName.toUpperCase(),
                total: totalScore,
                average: averageScore.toFixed(2),
                grade: grade,
                status: status
            };

            studentRecords.push(studentRecord);

            alert("Student record added successfully!");

            document.getElementById("result").innerHTML = `
                <h3>Result Analysis</h3>
                <p><strong>Name:</strong> ${studentName.toUpperCase()}</p>
                <p><strong>Total Score:</strong> ${totalScore}</p>
                <p><strong>Average Score:</strong> ${averageScore.toFixed(2)}</p>
                <p><strong>Grade:</strong> ${grade}</p>
                <p><strong>Status:</strong> ${status}</p>
                <p><strong>Data Type of Name:</strong> ${typeof studentName}</p>
                <p><strong>Data Type of Average:</strong> ${typeof averageScore}</p>
            `;

            displayRecords();
        }