function EmployeeInfo(name,Salary) 
{ 
console.log("Wellcome " + name+ " Your monthly Salary is "+ Salary) 
} 
console.log ("This is my first progame") 
var EmpName=" Empire" 
var EmpSalary= 50000 
// calling of the function EmployeeInfo 
EmployeeInfo(EmpName,EmpSalary)
const EmpSkills= (skills) => {
    console.log("Expert in " + skills
    )
}
EmpSkills("SQL")

const student=require('./Studentinfo')
const person=require('./Person')

console.log("Student Name: " +student.getName())
console.log(student.Location())
console.log(student.dob)
console.log(student.Studentegrade())
console.log("grade is " +student.Studentegrade(55))

person1= new person("William ", "Canada ", "25 ", "Williamkelvin0171@outlook.com")
console.log("using Person Module ", person1.getPersonInfo())
console.log("Programe ended")