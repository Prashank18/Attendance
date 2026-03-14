// ADMIN LOGIN

function adminLogin(){

let u=document.getElementById("auser").value
let p=document.getElementById("apass").value

if(u=="admin" && p=="admin123")
window.location="admin.html"
else
alert("Wrong Admin Login")

}


// TEACHER LOGIN

function teacherLogin(){

let u=document.getElementById("tuser").value
let p=document.getElementById("tpass").value

let teachers=JSON.parse(localStorage.getItem("teachers"))||[]

let teacher=teachers.find(t=>t.user==u && t.pass==p)

if(teacher){

localStorage.setItem("currentTeacher",u)

window.location="teacher.html"

}else{

alert("Invalid Teacher")

}

}


// ADD TEACHER

function addTeacher(){

let name=document.getElementById("teacherName").value
let user=document.getElementById("teacherUser").value
let pass=document.getElementById("teacherPass").value

let teachers=JSON.parse(localStorage.getItem("teachers"))||[]

teachers.push({name,user,pass,subjects:[]})

localStorage.setItem("teachers",JSON.stringify(teachers))

loadTeachers()

alert("Teacher Added")

}


// LOAD TEACHERS

function loadTeachers(){

let teachers=JSON.parse(localStorage.getItem("teachers"))||[]

let select=document.getElementById("teacherSelect")
let list=document.getElementById("teacherList")

if(!select) return

select.innerHTML=""
list.innerHTML=""

teachers.forEach(t=>{

let option=document.createElement("option")
option.value=t.user
option.innerText=t.name

select.appendChild(option)

let li=document.createElement("li")
li.innerText=t.name+" → "+t.subjects.join(", ")

list.appendChild(li)

})

}

loadTeachers()


// ASSIGN SUBJECT WITH SEM

function assignSubject(){

let subject=document.getElementById("subjectName").value
let sem=document.getElementById("semesterAssign").value
let teacherUser=document.getElementById("teacherSelect").value

let teachers=JSON.parse(localStorage.getItem("teachers"))

teachers.forEach(t=>{

if(t.user==teacherUser){

t.subjects.push(subject+" (Sem "+sem+")")

}

})

localStorage.setItem("teachers",JSON.stringify(teachers))

loadTeachers()

alert("Subject Assigned")

}


// LOAD SUBJECTS FOR TEACHER

function loadTeacherSubjects(){

let teacherUser=localStorage.getItem("currentTeacher")

let teachers=JSON.parse(localStorage.getItem("teachers"))

let teacher=teachers.find(t=>t.user==teacherUser)

let select=document.getElementById("subjectSelect")

if(!select) return

select.innerHTML=""

teacher.subjects.forEach(s=>{

let option=document.createElement("option")

option.value=s
option.innerText=s

select.appendChild(option)

})

}


// ADD STUDENT

function addStudent(){

let roll=document.getElementById("studentRoll").value
let name=document.getElementById("studentName").value
let sem=document.getElementById("semesterSelect").value

let students=JSON.parse(localStorage.getItem("students"))||[]

students.push({roll,name,sem})

localStorage.setItem("students",JSON.stringify(students))

loadStudents()

alert("Student Added")

}


// LOAD STUDENTS

function loadStudents(){

let sem=document.getElementById("semesterSelect").value

let students=JSON.parse(localStorage.getItem("students"))||[]

let table=document.getElementById("studentTable")

if(!table) return

table.innerHTML=`<tr>
<th>Roll</th>
<th>Name</th>
<th>Present</th>
</tr>`

students.forEach(s=>{

if(s.sem==sem){

let row=table.insertRow()

row.insertCell(0).innerText=s.roll
row.insertCell(1).innerText=s.name
row.insertCell(2).innerHTML="<input type='checkbox'>"

}

})

}


// SAVE ATTENDANCE

function saveAttendance(){

let subject=document.getElementById("subjectSelect").value

let table=document.getElementById("studentTable")

let data=JSON.parse(localStorage.getItem("attendance"))||{}

for(let i=1;i<table.rows.length;i++){

let roll=table.rows[i].cells[0].innerText
let present=table.rows[i].cells[2].children[0].checked

let key=roll+"_"+subject

if(!data[key])
data[key]={total:0,present:0}

data[key].total++

if(present)
data[key].present++

}

localStorage.setItem("attendance",JSON.stringify(data))

alert("Attendance Saved")

}


// STUDENT CHECK

function checkAttendance(){

let roll=document.getElementById("roll").value
let subject=document.getElementById("subject").value

let data=JSON.parse(localStorage.getItem("attendance"))||{}

let key=roll+"_"+subject

if(!data[key]){

alert("No Attendance Record")

return

}

let percent=(data[key].present/data[key].total)*100

document.getElementById("percent").innerText=
"Attendance: "+percent.toFixed(2)+"%"

}