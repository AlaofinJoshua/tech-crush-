//question 1:using the map method, create a new array where each number is doubled 
const initialNumber = [1, 2, 3, 4, 5];
let doubleNumber = initialNumber.map( x => x * 2)
console.log(" Double Number" , doubleNumber)

//question 2: return scores greater than or equal to 300
const scores = [250, 300, 350, 200, 400, 180, 160]
let lessScore = scores.filter((score) =>{
    return score >= 300
})
console.log(lessScore)

//question 3: get me sum of all items in the array 
const sum = [2000 , 3000 , 400 , 100 , 600];
let total = sum.reduce(function(acc, updatedSum){
    return acc + updatedSum;
},0);
console.log(total)

//question 4: add "green" to the end of the array and remove "red" from the array 
const colors = ["blue" , "yellow" , "red"];