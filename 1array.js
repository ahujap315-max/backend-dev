// alert("aa");

// foreach function 
var arr = [1,2,34,35 , "hello"];
arr.forEach(function(val){
    console.log(val + "paras");
});


// map function -->
var arr2 = arr.map(function(val){
    return val+5;
})
console.log(arr2);

console.log(arr.map((val) =>{
    return 55;
}));


//filter function -->
var arr3 = arr.filter(function(val){
    if(val>3){
        return true;
    } 
    else return false;
})//if val returns true then it will be added to new array

var ans = arr.filter((val) =>{
    return val > 3;
});
console.log(ans);

// find function 
var res = arr.find(function(val){
    if(val == 2) return val;
});

// indexOf 
arr.indexOf(12); // returns the index

/*
summary -->
foreach -->sabko update Kro 
map --> new bnake update Kro
indexOf --> index nikalo
find --> find karo
filter --> ifelse ka dost 
*/
var q = arr.length
//similarly we can find length of function
function abcd(){

}
abcd.length // --> gives the no of parameters passed to the function
