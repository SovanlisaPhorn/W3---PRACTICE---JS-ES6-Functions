let students = [
  { id: 1, name: "Trang", grade: "A" },
  { id: 2, name: "Hai", grade: "B" },
  { id: 3, name: "Linh", grade: "C" },
];

function updateStudentGrade(studentsArray, idToUpdate, newGrade) {
  // Step 1: Use findIndex to find the student
  const indexToUpdate = studentsArray.findIndex(student => student.id === idToUpdate);

  if (indexToUpdate !== -1) {
    // Step 2: Create a copy of the original array
    const updatedArray = [...studentsArray];

    // Step 3: Update the grade in the copied array
    // Note: To be fully immutable, we also clone the student object itself
    updatedArray[indexToUpdate] = { 
      ...updatedArray[indexToUpdate], 
      grade: newGrade 
    };

    return updatedArray;
  } else {
    // Step 4: Log message and return original array if not found
    console.log(`Student with ID ${idToUpdate} not found.`);
    return studentsArray;
  }
}

// Original array of students
console.log("Original students array:", students);

// Update the grade of the student with ID 2 to "A"
let updatedStudents = updateStudentGrade(students, 2, "A");

// Updated array of students
console.log("Updated students array:", updatedStudents);