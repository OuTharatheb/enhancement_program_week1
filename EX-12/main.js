// EXERCISE 12: Write a for...in loop to iterate over the student object you created above

// Your code here:
let student ={name:"Theb",age:"17",major:"CS"}
for(let students in student ){
    console.log(students+":"+student[students])
}