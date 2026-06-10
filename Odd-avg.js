// put odd number in an Array
function oddAverage(numbers) {
    const odds = [];
    for (const number of numbers) {
        if (number % 2 === 0) {
            // console.log(number);
            odds.push(number)
        }

    }
    //odds is the array that contais only the odd numbers
    let sum = 0;
    console.log(odds)
    const len = odds.length;
    for (const number of odds) {
        sum = sum + number;

    }
    console.log(sum, len);
    return sum / len
}

const numbers = [42, 13, 58, 65, 81, 96, 7,1,13];
const avg = oddAverage(numbers);
console.log('average of the odd numbers is : ', avg.toFixed(2));