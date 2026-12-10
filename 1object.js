var obj = {
    name: "harsh",
    age : 12
};
console.log(obj.name);
obj.age = 25; // this will update the value of age of obj

// if we dont want to update the value of obj we can freeze it
Object.freeze(obj);
obj.name = "pagal";//it will not get updated

//function is a type of object in javascript at its core

function abcd(){
    return 12;
};



var ss = abcd(); // -->code goes from 1st line till 20th then when function is called its control goes to the function and runs till its return statement. 

