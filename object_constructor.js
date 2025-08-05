function person(name,age,place){
    this.name=name
    this.age=age
    this.place=place
    this.dis=function(){
        console.log("name: "+this.name+"  age: "+this.age+"  place: "+this.place)  
    }
}
var sijeesh=new person("sijeesh",20,"palakkad")
var sijee=new person("sijee",21,"nanniode")

sijeesh.dis()
sijee.dis()