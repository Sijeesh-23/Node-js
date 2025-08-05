var person={name:"sijeesh", age:20, place:"palakkad", 
    dis:function(){
    console.log(this.name)
}}

person.place="nanniode"

person.dob="23-09-2004"

for (var i in person){
    console.log(person[i])
}

console.log(person.dis())