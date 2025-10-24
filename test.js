const { sum, fromDollarToYen, fromEuroToDollar, fromYenToPound } = require('./app.js')

test('add 14 + 9 to equal 23', () => {
    let total = sum(14,9);

    expect(total).toBe(23);
});

test('multiply 10 USD * 156.5  to equal 1565 JPY', () => {
    let total = fromDollarToYen(10,156.5);

    expect(total).toBe(1565);
});

test('multiply 20 EUR * 1.07 to equal 21.40 USD', () => {
    let total = fromEuroToDollar(20,1.07);
    expect(total).toBe(21.40);
});

0.87
test('multiply 40 JPY * 0.87 to equal 34.80 GBP', () => {
    let total = fromYenToPound(40,0.87);
    expect(total).toBe(34.80)
});

