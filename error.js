//syntax error
//let add = (5 + 3
//console.log(add)

//reference error

//console.log(add)

//let age = 25 
//console.log(age.toUpperCase())

try{
    //code that might fail goes here
    let result = 10 / 0;
    console.log(result);
    undefinedFunction(); // This will cause an error!
} catch (error) {
    // This runs ONLY if something goes wrong
    console.log("An error occured:" + error.message);
}

console.log("The program continues here.");

try{
    let age =25 
    console.log(age.length())
}catch(error){
    console.log("An error occurred:" + error.message);
}

function loadUserData(userId) {
    console.log("Starting to load data...");
    try{
        if (!userId.startswith("BAD")){
            throw new Error("User ID must start with BAD");
        }
        console.log("Data loaded for user: " + error.message)
    } catch (error) {
        console.log("Failed: " + error.message);
    } finally {
        console.log("Loading complete. Closing connection."); //ALWAYS runs
    }
}