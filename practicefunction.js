function congratulate(user, day){
    console.log("congratulations" + user , "on your" + day , "achievement");
    return user , day
}

let steps = 12000;
let workoutTime = 60;

if (steps > 10000) {
    congratulate(" Daniel" , " Monday");
}

if (workoutTime > 30) {
    congratulate(" Alice" , " Tuesday");
};

function calculateFinalPrice(price, itemName){
    let taxRate = 0.1;
    let discount = 0.2;
    let deliveryFee = 5;

    let totalPrice = (price * (1 - discount)) * (1 + taxRate) + deliveryFee;

    console.log("final price for" + itemName , "is" , + totalPrice);
    return price, itemName;
    
}

calculateFinalPrice(80, " Shoes")