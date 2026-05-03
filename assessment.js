//Task 1: Creating Variables
let customerName = "Joshua Sam";
let customerAge = 20;
let bookTitle = "Learning Backend";
let bookPrice = 5000;
let quantity = 2;
let isStudent = true;
//console.log(customerName)
//console.log(customerAge)
//console.log(bookTitle)
//console.log(bookPrice)
//console.log(quantity)
//console.log(isStudent)

//Task 2: Arithmetic Operators

let totalPrice = bookPrice * quantity;
//console.log(totalPrice)

//Task 3: Comparison Operators
let isAdult = customerAge >= 18;
let buyingManyBooks = quantity > 3;
let isBookFiveThousand = bookPrice === 5000;

//console.log(isAdult)
//console.log(buyingManyBooks)
//console.log(isBookFiveThousand)

//Task 4: Non-Primitive Data Type

let customerOrder = { 
    customerName: customerName , 
    bookTitle: bookTitle , 
    quantity: quantity , 
    totalPrice: totalPrice
};
//Task 5: Print the Results
console.log("Customer Name:" , customerName);
console.log("Book Title:" , bookTitle);
console.log("Total Price:" , totalPrice);
console.log("Is Customer an Adult:" , isAdult);
console.log("Buying More Than 3 Books?:" , buyingManyBooks);
console.log("Is Book Price 5000:" , isBookFiveThousand);