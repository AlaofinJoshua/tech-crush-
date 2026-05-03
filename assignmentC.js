// Section A Question 1
const numbers1 = [2, 4, 6, 8, 10];

numbers1.forEach(function(num) {
    console.log(num * 2);
});

// Question 2
const names = ["Esther", "John", "Ada", "Mike"];

names.forEach(function(name) {
    console.log("Hello " + name + "!");
});

// Section B Question 3
const numbers2 = [1, 2, 3, 4, 5];

const squaredNumbers = numbers2.map(function(num) {
    return num * num;
});

console.log(squaredNumbers);

// Question 4
const prices = [100, 200, 300];

const discountedPrices = prices.map(function(price) {
    return price - (price * 0.10);
});

console.log(discountedPrices);

// Question 5
const numbers3 = [5, 12, 8, 20, 3];

const greaterThanTen = numbers3.filter(function(num) {
    return num > 10;
});

console.log(greaterThanTen);

// Question 6
const ages = [15, 22, 17, 30, 18];

const adults = ages.filter(function(age) {
    return age >= 18;
});

console.log(adults);

// Bonus Question
const numbers4 = [10, 15, 20, 25, 30];

const result = numbers4
    .filter(function(num) {
        return num > 20;
    })
    .map(function(num) {
        return num * 2;
    });

console.log(result);