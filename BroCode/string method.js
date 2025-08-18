let message = "this is a string message.!!"

console.log(typeof message);

console.log(message);


// strings have indexing which means we can access them through iteration and they are iterable

// for(let i=0;i<message.length;i++){
//     console.log(message.charAt(i))
// }

// we can also find index of a give character 

let char = "i"
console.log(message.indexOf(char)); // this is to find the index 
console.log(message.lastIndexOf(char)); // this is to find the last index 

//to replace all

let number = "123-456-789"
// console.log(number);
// number = number.replaceAll("-", "")
// console.log(number);
// let newNumber = Number(number)
// console.log(newNumber+" is : "+typeof newNumber)


// some honourable mentions are .includes .repeat .padStart

// number = number.padStart(20,"0")
// number = number.padEnd(20,"0")
