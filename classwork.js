let msg = " Hello world! ";

//1. remove extraspaces
let removeSpace = msg.trim()
console.log(removeSpace)

//2. check if it starts with "hello"
let starts = msg.startsWith("Hello")
console.log(starts)

//3. check if it ends with world
let ends = msg.endsWith("world")
console.log(ends)

//4. change to lower case
let lowerCase = msg.toLowerCase()
console.log(lowerCase)

//5. change to upper case
let upperCase = msg.toUpperCase()
console.log(upperCase)

//6. check the position of world
let position = msg.indexOf("world")
console.log(position)

//7. replace world to nigeria
let replaced = msg.replace("world", "Nigeria")
console.log(replaced)

//8. replace "l" to 1 
let replacing = msg.replaceAll("l", 1)
console.log(replacing)

//9. slice 2 and 8
let msgslice = msg.slice(2, 8)
console.log(msgslice)