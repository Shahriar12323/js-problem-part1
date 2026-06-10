// // // function censiusToFahrenheit (Celsius){
// // //     const Fahrenheit = (Celsius * (9/5)+32);
// // //     return Fahrenheit
// // // }
// // // const result = censiusToFahrenheit(6);
// // // console.log(result)

// // // task2
// // const numbers = [5, 6, 11, 12, 98, 5];
// // let findNumber = 25;

// // function findNumbers(numbers) {
// //     const array = [];
// //     for (const number of numbers) {
// //         if (number === findNumber) {
// //             array.push(number)
// //         }

// //     }
// //     const len = array.length;
// //     return len;
// // }

// // const result = findNumbers(numbers);
// // console.log(result);

// function countString(str){
//     const len=[];
//     const word=str.split('');
//     for(let i=0; i<str.length; i++){
//         if(word[i] === 'a' ||
//             word[i] === 'e'||
//             word[i] === 'i'||
//             word[i] === 'o'||
//             word[i] === 'u'||
//             word[i] === 'a'||
//             word[i] === 'E'||
//             word[i] === 'I'||
//             word[i] === 'O'||
//             word[i] === 'U' 
//         ){
//            len.push(word[i]);
//         }
//     }
//         return len.length;
    
// }
// const str = countString('The five boxing wizards jump quickly.Pack my box with five dozen liquor jugs.Sphinx of black quartz, judge my vow.')
// console.log(str);


// function countString(str) {
//     let count = 0;

//     for (const letter of str) {
//         if ('aeiouAEIOU'.includes(letter)) {
//             count++;
//         }
//     }

//     return count;
// }

// const result = countString(
//     'The five boxing wizards jump quickly'
// );

// console.log(result);



// task 4
// const sentence = 'I am learning Programming to become a programmer';

// function findMinWord(sentence) {

//     const words = sentence.split(' ');
//     let longestWord = '';

//     for (const word of words) {

//         if (word.length > longestWord.length) {
//             longestWord = word;
//         }
//     }

//     return longestWord;
// }

// const result = findMinWord(sentence);
// console.log(result);

