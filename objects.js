let obj = {
    name: "Esther",
    age: 25,
    profession : "Developer"
};

let student = {
    name: "Ngozi Adeyemi",
    age: 21, 
    department: "Computer Science",
    isEnrolled: true
};

console.log(student.name)
console.log(student["age"])

let employee = {
    name: "Tunde Balogun",
    role: "Frontend Developer",
    salary: 450000,
    city: "Lagos"
};

let newName = employee.name
let newRole = employee.role

const {name , role , salary , city} = employee
console.log(name)
console.log(role)
console.log(salary)
console.log(city) 

let courses = {
    CSC401 : "Data Structures",
    CSC402 : "Algorithms",
    CSC403 : "Operating Systems",
    CSC404 : "Database Systems"
}

let {CSC401 : CSC400} = courses 
console.log(CSC400)

const user = {
    name : "Esther",
    password : "12345",
    isfemale : true,
    city : "Lagos",
    age : 25
}

console.log(Object.keys(user))
console.log(Object.values(user))
console.log(Object.entries(user))

//for in
for (let key in user){
    console.log("these are the keys :" + key)
    console.log("these are values :" + user[key])
}