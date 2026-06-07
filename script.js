//we have to count the appearance of numbers as an object

// answer should be in key value pairs

// the given numbers wil be arrays

function arrObj(arr) {
  let count = {};
  for (let i = 0; i < arr.length; i++) {
    let key = arr[i];

    if (count[key] === undefined) {
      count[key] = 1;
    } else {
      count[key]++;
    }
  }

  return count;
}

console.log(arrObj([1, 1, 1, 2, 2, 3, 4, 5, 6]));
