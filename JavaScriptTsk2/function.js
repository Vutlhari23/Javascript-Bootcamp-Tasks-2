const studentName = document.getElementById('name');
const studentMark = document.getElementById('mark');
const saveBtn = document.getElementById('btn');
const outputSpace = document.getElementById('response')
let studentList= document.getElementById('studentList');


function determineResults(name, score) {





    if (isNaN(score) || score< 0 || score> 100){
         window.alert("Please enter  a mark between 0 and 100.");
         return false;
    }
    if (score >= 80 && score <= 100) {

        return `${name}  PASS (Distinction)`;

    } else if (score >= 65 && score < 79) {
        return `${name}   PASS (Merit)`;
    } else if (score >= 50 && score <= 64) {
        return `${name} PASS (Pass)`;

    } else if (score <= 49) {
        return `${name}   FAIL (Fail)`;
    } else {
        return 'You have entered an invalid Mark'
    }

}
function addStudents(studentName, studentMark){
 const myNewStudent=document.createElement('li');
        myNewStudent.innerHTML =`Student ${studentName} obtained  ${studentMark} %`;
        studentList.appendChild(myNewStudent);
studentName.value = "";
studentMark.value = "";
}
saveBtn.addEventListener('click',
    function () {
     event.preventDefault();


        const nameValue = studentName.value;
        const markValue = Number(studentMark.value);
        const marksFeedback = determineResults(nameValue, markValue);
       if (marksFeedback!==false) {


           outputSpace.innerHTML = ` Results for ${marksFeedback}`
           addStudents(nameValue, markValue);
       }

         if (marksFeedback !== false) {
             // Change feedback text color depending on pass/fail status
             if (markValue >= 50) {
                 outputSpace.style.color = "green";
                 outputSpace.style.fontSize="30px";
             } else {
                 outputSpace.style.color = "red";
                 outputSpace.style.fontSize="30px";
                 
             }
         }
 });






