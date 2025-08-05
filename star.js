var n = 5
for (i=0;i<=n;i++){
    var star = "* "
    var sp = ' ';
    console.log(sp.repeat((n-i))+star.repeat((i*2-1)));
}