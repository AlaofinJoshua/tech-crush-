// Number 1 SUbstring & Slice
const str = "Nigeria is awesome";

// Using substring()
const country = str.substring(0, 7);

// Using slice()
const wordIs = str.slice(8, 10);

console.log(country); // Nigeria
console.log(wordIs);  // is

// Split 
const names = "John,Jane,Doe";

// Split into array
const namesArray = names.split(",");

// Join with space
const joinedNames = namesArray.join(" ");

console.log(namesArray);   // ["John", "Jane", "Doe"]
console.log(joinedNames);  // John Jane Doe


const path = "/user/home/docs";

// Number 2 Split path
const pathArray = path.split("/");

// Get "home"
const homeFolder = pathArray[2];

console.log(pathArray);   // ["", "user", "home", "docs"]
console.log(homeFolder);  // home

//MIX

const email = "user@example.com";

// Number 3 Get username
const username = email.split("@")[0];

// Check domain
const isDotCom = email.endsWith(".com");

// Replace @ with AT
const replacedEmail = email.replace("@", "AT");

console.log(username);       // user
console.log(isDotCom);       // true
console.log(replacedEmail);  // userATexample.com


