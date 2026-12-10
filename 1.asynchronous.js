// the below commented lines will not work in my laptop (sir will tell the reason later)(just remember for now await can work without async js also)
// var blob = await fetch(`https://randomuser.me/api/`);
// var res = await blob.json();
// console.log(res); 

async function abcd(){
    var blob = await fetch(`https://randomuser.me/api/`);
    var ans = await blob.json();
    console.log(ans);
    console.log(ans.results[0].name);
    //we said our data to go and bring data from another site --> now we dont know how much time it will take to come back data as we are depend on 3rd party
    //thus fetch is async
    // it is non blocking
    //fetch will go to the sidestack and process it
}

abcd(); 
//await pure function ka execution pause krta hnn -> sir ne aisa kuch kha tha

//promises krke bhi kuch hota hnn