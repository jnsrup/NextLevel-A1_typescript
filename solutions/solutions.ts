// Problem-1: Solution:=>
function filterEvenNumbers( number: number[]): number[]{
    return number.filter(numb=> numb % 2 ===0)
}
console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6])) 


// Problem-2: Solution:=>
function reverseString(word: string): string{
    return word.split("").reverse().join("")
}
console.log(reverseString("typescript"))



// Problem-3: Solution=>
 type StringOrNumbers = string | number ;


function  checkType( input : StringOrNumbers ): String | Number {
    if(typeof input === "string" ){
        return "String"
    }
    else{
        return "Number"
    }

}
console.log(checkType(1234));


// Problem-4: Solution=>
type User ={
    id: number;
    name: string;
    age: number;
}
const user : User ={
 id: 1, name: "John Doe", age: 21 
}

const getProperty = ( obj: User, key: keyof User  ) =>{
return obj[key];
}
 const result = getProperty(user, "id" )
console.log(result);



// Problem-5 : Solution=>

interface Book  {
    title : string;
    author : string;
    publishedYear: number;

};

function toggleReadStatus (book: Book){
    return{
        ...book,
        isRed: true,
    }
}
const myBook = {
    title : "TypeScript Guide",
    author: "jhon doe",
    publishedYear: 2024,

}
const res = toggleReadStatus(myBook);
console.log(res);




// Problem-6: Solution:=>


class Person{
    name: string;
    age: number;

    constructor(name: string, age: number){
        this.name = name;
        this.age =age;
    }
}

class Student extends Person{
    grade: string;

    constructor(name: string, age: number, grade: string){
        super(name, age);
        this.grade= grade;
    }

    getDetails(): string{
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;

    }
}
const student = new Student("Alice", 20, "A");
console.log(student.getDetails());



// Problem-7: Solution:=>
function getInersection(arr1:number[], arr2: number[]): number[] {
    return arr1.filter((numb)=> arr2.includes(numb));
}
 
 const result7 = getInersection(
    [1,2,3,4,5],
    [3,4,5,6,7]
 )
 console.log(result7)

