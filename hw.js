const input = require("sync-input")
let shouldContinue = false;
function convertCurrency() {
    
    const currencies = {
        USD: 1,
        JPY: 150,
        EUR: 0.9,
        RUB: 90,
        GBP: 0.85,
    };

    
    function convert(amount, currencyFrom, currencyTo) {
        // convert from to usd
        const usdAmount = amount / currencies[currencyFrom];
        // convert usd to to
        const result = usdAmount * currencies[currencyTo];
        return result.toFixed(2);
    }

    console.log(`We can convert:\n USD: ${currencies.USD}\n JPY: ${currencies.JPY}\n EUR: ${currencies.EUR}\n RUB: ${currencies.RUB}\n GBP: ${currencies.GBP}`);
    
    let currencyFrom;
    let currencyTo;

    while (true) {
    
        while (true) {

            currencyFrom = input("Enter the currency to convert from: ").toUpperCase();
            
            if (!(currencyFrom in currencies)) {
                console.log("Invalid currency to convert from, try again");
                continue;
            }
            
            break;
        }

    
        while (true) {
            
            currencyTo = input("Enter the currency to convert to: ").toUpperCase();

            if (!(currencyTo in currencies)) {
                console.log("Invalid currency to convert to, try again");
                continue;
            }

            break;

        }
        if (currencyFrom === currencyTo) {

            console.log("You are not converting in different currencies");
            continue;

        }

        break;

    }
   

    let amount;
    while (true) {

        const rawAmount = input("Enter the amount to convert: ");
        amount = parseFloat(rawAmount);

        if (!isNaN(amount) && amount > 0) {
            break;  
        }

        console.log("Invalid amount or less than or equal to 0");

    }

    console.log(`Results: ${amount} ${currencyFrom} is equal to ${convert(amount, currencyFrom, currencyTo)} ${currencyTo}`);

    shouldContinue = true;

}

function goodbyes() {

    console.log("Thank you for using the currency converter");
    console.log("Have a good one");

}

console.log("Welcome to  our CURRENCY CONVERTER!");
while (true) {

    console.log(`What do you want to do exactly${shouldContinue ? " next" : ""}?`);
    console.log(`1. Convert to currency${shouldContinue ? " again" : ""}`);
    console.log("2. Exit");

    const choice = input("Enter number of your choice: ");

    if (choice === "1") {

        convertCurrency();

    } else if (choice === "2") {

        goodbyes();
        break;

    } else {

        console.log("Incorrect choice, try again!");

    }

}
