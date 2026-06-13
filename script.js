//we have to count the appearance of numbers as an object

// answer should be in key value pairs

// the given numbers wil be arrays

function arrObj(arr) {
  let count = {};
  let maxNum = 0;
  let mode;

  // mode and maxNum is for checking which number is the one that is appearing most of the time 
  

  for (let i = 0; i < arr.length; i++) {
    let key = arr[i];

    if (count[key] === undefined) {
      count[key] = 1;
    } else {
      count[key]++;
    }

    if (count[key] > maxNum) {
      maxNum = count[key];
      mode = key;
    }
  }
  console.log(count);
  return mode;
}

console.log(arrObj([1, 1, 1, 2, 2, 3, 4, 5, 6]));


// output of this code will be 
{ '1': 3, '2': 2, '3': 1, '4': 1, '5': 1, '6': 1 }
1
// 1 is the number that is most repeated in the given array

// the array number will be in string and their appearance will be in numbers
