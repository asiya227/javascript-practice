//check if a number is present in an array USING INCLUDES = return boolean value
let x = 3
let z = [4, 5, 6, 2, 1]
   if (z.includes(x)) {
        console.log("x is present inside array z :")
} else { console.log("x is not presnet in array z") }

//if number present in an array and get the index of it USING indexOf()
let h = [1, 2, 3, 4, 5]
let th = 3
console.log("if the number is present in th array h , the index is :",h.indexOf(th))
// using some() i
console.log("using some method", h.some(H => H == th))
//using for loop
console.log("track a number in an array using for loop")
for (let r = 0; r < h.length; r++){
    if (h[r] === th) {
        console.log("present",h[r])
    }
}

//loop= for,while,do-while
let i
console.log("for loop")
for (i = 0; i <= 5; i++) 
    console.log(i)
console.log("outside the loop", i)
 
//we can do same thing is while loop as well ,vice versa
//while is a entry control loop 
let w = 0
console.log("while loop")
while (w<= 5) {
    console.log(w)
    w++
} console.log("outside while loop", w) 

//do while loop will run atleast once no matter what , it is exit control loop
let d=0
console.log("Do while loop")
do {
    console.log(d)
    d++
} while (d <= 5)
console.log("outside the do while loop", d)


//break, continue
/*console.log("Break example: ")
while (true) {
    let num = Number(prompt('enter a number: '))
    if (!isNaN(num))
        break
}
    */
console.log("continue:")
for (let a = 1; a <= 10;a++) {
    if (a % 2 == 0)
        continue
    console.log("odd num from 1 to 10:")
    console.log(a)
}

/*let x = 3;
let z = [4, 5, 6, 2, 1]
 if (z.includes(x)) {
        console.log("x is present inside array z :")
    }else{console.log("x is not presnet in array z")}
 
    //using find
        */

//ARRAY BASIC METHODS
let num = [1, 2, 3, 4, 5, 6]
console.log( num.shift())
console.log("shift removes elkement from start of the array and returns removed value", num)
console.log(num.unshift('11'))
console.log("unshift - adds elemet to the start of the array and return new length ",num)
//to delete array => delete num[2] & print to check result
// mention array index directly
//if lenght not know use num.lenght to get length of array num
// splice - splice(starting index,no of elements to be deleted from starting index , values to insert from starting index)
num.splice(2, 1,12)
 //delete 1  elementr starting at index 2 & ( replacing 12 instead of 3 )
console.log("splice operation ",num)

//num.splice(2,2,12,13) here removing 2 elements  from index 2 and replacing 12 and 13

// array filter 
let students = [
  { name: "Asiya", role: "Intern", mark: 60 },
  { name: "Rahima", role: "Junior", mark: 90 },
  { name: "Jhon", role: "Senior", mark: 50 },
  { name: "Peter", role: "Junior", mark: 59 }
]
let passS = students.filter(s =>s.mark >= 60)
console.log("Passed students: ", passS)
let failS = students.filter(s => s.mark < 60)
console.log("Failed students:", failS)
//without filter


num.reverse()
console.log("reverse array :", num)        // reverse array

//join - converst array  to string 
let j = num.join()
console.log("join converts array to string ", j)

//split 
let str = "A s i y a"
let sa = str.split(" ")
console.log("split converts string to array by seperating using space: ", sa)
let str1 = "r,a,h,i,m,a"
let sa1 = str1.split(",")
console.log("split using commas also : ", sa1)
let jk = [str, str1]
console.log("to join 2 array (2d array)", jk)

let kj = str.concat(str1)
console.log("to join 2 array v use concat operator for 1Dimensonal: ", kj)

//spread operator to join 2 array
let jo = [...str, ...str1]
console.log("another way to join 2 array just like concat: spread operator: ", jo)
//lenth and sort () 
console.log("lenght of array: ", sa.length) // Returns the number of elements
console.log("sort method: ",sa.sort())  // Sorts the array