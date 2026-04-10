// 1-masala -- arraydagi eng ko'p uchraydaigan sonni va nechta ekanini topish

// function findMost(arr) {
//   let count = {}
//   let sum = 0
//   let result = null

//   for (let i = 0; i < arr.length; i++) {
//     let num = arr[i]

//     count[num] = (count[num] || 0) + 1

//     if (count[num] > sum) {
//       sum = count[num]
//       result = num
//     }
//   }
//   return "element: " + result + " count: " + sum
// }
// console.log(findMost([3, 4, 5, 5, 3, 7, 7, 5]));

// 2-masala -- arrraydagi juft sonlar sonini hisoblash

// function countEvents(arr) {
//   let count = []

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//       count++
//     }
//   }
//   return count
// }
// console.log(countEvents([2, 1, 2, 3, 4]));

// 3-masala -- arraydagi bir marta uchraydigan elementni ajratish

// function findNum(arr) {
//   let count = {}
//   let sum = 0

//   for (let i = 0; i < arr.length; i++) {
//     let num = arr[i]

//     count[num] = (count[num] || 0) + 1

//     if (count[num] > sum) {
//       sum = count[num]
//     }
//   }
//   let result = []
//   for (const key in count) {
//     if (count[key] === sum) {
//       result.push(Number(key))
//     }
//   }
//   return result
// }
// console.log(findNum([1, 2, 2, 3, 4, 4, 5]));

// 4-masala -- stringdagi sozlar tartibi teskari qilish

// function stringCount(str) {
//   return str.split(" ").reverse().join(" ")
// }
// console.log(stringCount("Men JavaScriptni o'rganaman"));

// 5-masala -- string faqat raqamalrdan iborat bolsa true aks holda false

// function findNumber(str) {
//   return str !== "" && !isNaN(str)
// }
// console.log(findNumber("12345vv"));

// 6-masala -- array ichidagi "e" harfi ikki martadan kam uchramaydiganlarini qaytar

// function String(arr) {
//   return arr.filter(word => {
//     let count = 0
//     for (let char of word) {
//       if (char === "e") {
//         count++
//       }
//     }
//     return count > 1
//   })
// }
// console.log(String(["elephant", "apple", "tree", "cheese", "banana"]));

// 7-masala -- arraydagi harflarni faqat alifbo tartibida osganlarini qoldiring

// let arr = ["abc", "dog", "xyz", "cat"]
// function isAlphabetical(word) {
//   for (let i = 0; i < word.length - 1; i++) {
//     if (word[i] > word[i + 1]) {
//       return false
//     }
//   }
//   return true
// }
// let result = arr.filter(isAlphabetical)
// console.log(result);

// 8-masala -- sonlarni stringni number qilish number string qilish usullari

// function toArray(num) {
//   return String(num).split("").map(Number)
// }
// function toNumber(arr) {
//   return Number(arr.join(''))
// }
// console.log(toArray(235));
// console.log(toNumber([2, 3, 5]));

// 9-masala -- [] buni nechta marta borligini tekshirish

// function measureDepth(arr) {
//   let count = 1
//   let result = arr
//   while (Array.isArray(result[0])) {
//     count++
//     result = result[0]
//   }
//   return count
// }
// console.log(measureDepth([[]]));

// 10-masala butun sonlarni ajratib ularni yigindisini topish

// function sumDigits(num) {
//   return String(num).split('').map(Number).reduce((sum, digits) => sum + digits)
// }
// console.log(sumDigits(4567));

// 11-masala -- unqie sozlarni topish

// function sindUnqie(str) {
//   let words = str.split(' ')
//   return words.filter(word => words.indexOf(word) === words.lastIndexOf(word))
// }
// console.log(sindUnqie("apple banana apple orange banana apple orange banana cherry, grape"));

// 12-masala -- arraydagi eng uzun sozni tpish

// function Stringhard(arr) {
//   let result = arr[0]
//   for (let word of arr) {
//     if (word.length > result.length) {
//       result = word
//     }
//   }
//   return result
// }
// console.log(Stringhard(["apple", "banana", "grapefruit", "kiwi"]));

// 13-masala -- raqamni joylashuvini teskari aylantirish

// function reverseNumbers(str) {
//   let nums = str.match(/\d/g).reverse()
//   let i = 0
//   return str.replace(/\d/g, () => nums[i++])
// }
// console.log(reverseNumbers("ab1cd2ef3gh"));

// 14-masala -- ikki array orasidagi umumiy elementni top

// function findCommon(arr1, arr2) {
//   let result = []
//   for (let item of arr1) {
//     if (arr2.includes(item)) {
//       result.push(item)
//     }
//   }
//   return result
// }
// let arr1 = [1, 2, 3, 4, 5]
// let arr2 = [4, 5, 6, 7, 8, 9]
// console.log(findCommon(arr1, arr2));

// 15-masala -- 

// function formatCommon(arr) {
//   return `(${arr.slice(0, 3).join('')}) ${arr.slice(3, 6).join('')}-${arr.slice(6).join('')}`
// }
// console.log(formatCommon([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]));
