class person{
    constructor(num1=2,num2){
        this.num1=num1
        this.num2=num2
        var a= num1+num2
        this.a=a
    }
    func(){
        console.log(this.a)
    }
}

var b=new person(undefined,5)
b.func()

