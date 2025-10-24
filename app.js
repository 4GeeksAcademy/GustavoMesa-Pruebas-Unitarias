console.log("funciona");

const sum = (a,b) => {
    return a+b;
}

let result = sum(7,3);
console.log(result);

let oneEurols = {
    "JPY": 156.5, // japan yen
    "USD": 1.07, // usd dollar
    "GBP": 0.87,
    "EUR": 1
}

const fromDollarToYen = (USD,JPY) => {
    return parseFloat((USD * JPY).toFixed(2));
}

const fromEuroToDollar = (EUR,USD) => {
    return parseFloat((EUR * USD).toFixed(2));
}

const fromYenToPound = (JPY,GBP) => {
    return parseFloat((JPY * GBP).toFixed(2));
}

module.exports = {sum, fromDollarToYen, fromEuroToDollar, fromYenToPound};