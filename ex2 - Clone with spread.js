let originalArray = [1, 2, 3, 4, 5];

function updateArray(array, index, newValue) {
  // Create a clone of the array using the spread operator
  let newArray = [...array];
  
  // Modify the clone, not the original
  newArray[index] = newValue;
  
  return newArray;
}

let updatedArray = updateArray(originalArray, 2, 10);

console.log("Original array:", originalArray); // Output: [1, 2, 3, 4, 5] (Unchanged!)
console.log("Updated array:", updatedArray);   // Output: [1, 2, 3, 10, 5]