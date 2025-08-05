
var http=require("http")
var fs=require("fs")
var url=require('url')

http.createServer(function (req,res){

    var q=url.parse(req.url,true)

    if(q.pathname==='/'){
        res.write('hello, how are you...?')
        res.end()
    
    }else if(q.pathname==='/signup'){
         fs.readFile("form.html",function(err,data){
         res.writeHead(200,{"content-type":"text/html"})
         res.write(data)
         res.end()
         })

    }else if(q.pathname==='/signupaction'){
        console.log(q.query)
        res.write('<h1> hello '+q.query.fname+' your signup was completed...</h1>')
        res.end()

    }else{
        res.writeHead(404,{"content-type":"text/html"})
        res.write('error')
        res.end()
    }
    
   
}).listen(7000,function (){
    console.log("server started...")
})
