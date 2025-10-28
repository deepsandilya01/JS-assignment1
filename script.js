// Introduction to JavaScript
// 1. Open any website → right-click → Inspect → Console → type: document.title
document.title //apple
//2. Try: alert(“Hello from Sheryians!”)
alert("Hello from Sheryians!");
//3. Write one line in your own words: “If HTML is skeleton, CSS is clothes — whatis JS?”
console.log("If HTML is skeleton, CSS is clothes, JS is the brain");
//4. Write one example of where you’ve seen JS being used (like popup, animation, etc.)
console.log("when a site asks for confirmation before deleting something");
// Goal: Observe what JS does on a webpage.



// Linking JavaScript Files
//1. Create an HTML file and link JS file like this:
//In style.js, write: console.log(“Connected!”)
console.log("Connected!");
//2. Move the script tag to the section and see what happens.
//3. Try using defer:
//<script defer src="script1.js"></script>
//<script defer src="script2.js"></script>
//Placing a script in the <head> without defer blocks the page and can cause errors if your script depends on body elements.
//Goal: Understand how to connect JS with HTML.




//Running JS in Browser Console
// 1. Open console and type: 2 + 2
//2. Type: alert(“Hi”)
//3. Try: prompt(“Your name?”)
//4. Type: let city = “Bhopal”; city



//Variables and Keywords (var, let, const)
//1. Declare your name using all three: var a = “Harsh”; let b = “Sheryians”; const c= “School”
var a = "Deep";
let b = "Sandilya";
const c = "lnct";
//2. Try reassigning them: a = “Updated”; b = “Updated”; c = “Updated”
a = "updated";
b = "updated";
//c = "updated";
//TypeError: Assignment to constant variable.
console.log(a);
console.log(b);
console.log(c);
//3. Create a variable inside curly braces using let and log it outside.
//4. Predict output before running.
// {
//     let name = "deep";
// }
// console.log(name);
//TypeError: name is not defined
//4. Write 3 examples where const is useful (like PI, baseURL, etc.)
// PI
const PI = 3.14;
//baseURL
const baseURL = "https://www.sheryians.com";
//API_KEY
const API_KEY = "1234567890";



//Logging and Interaction (console, alert, prompt)
//1. Log name, age, and city using console.log, console.info, console.warn.
const nm = "Deep";
const age = 20;
const city = "Bhopal";
console.log(nm, age, city);
//use console.log for print on console
console.info(nm, age, city);
//use console.info for print on console with info tag (in some browsers only)
console.warn(nm, age, city);
//use console.warn for print on console with warn tag
//2. Use prompt to take user’s name → alert a welcome message.
const user = prompt("What is your name?");
alert("Welcome, " + user + "!");
//3. Log typeof of user’s input.
console.log(typeof(user)); //string because prompt returns a string even if the user enters a number.
//4. Try: let age = prompt(“Enter age:”); console.log(age + 5); observe what happens.
let year = prompt("Enter your age:");
console.log(year + 5); //125



//Working with Strings
//1. let msg = “I love Sheryians”;
let msg = "I love Sheryians";
//2. Try msg.slice(2, 6) and predict the result.
console.log(msg.slice(2, 6)); //love
//3. Try msg.split(” “) and count words.
console.log(msg.split(" ")); //["I", "love", "Sheryians"]
//4. Try msg.replace(“love”, “study at”).
console.log(msg.replace("love", "study at")); //I study at Sheryians
//5. Template string example: let name = “Harsh”; console.log(Hey ${name}, welcome to JS!)
let name = "Raiyyan";
console.log(`Hey ${name}, welcome to JS!`); //Hey Raiyyan, welcome to JS!
//6. Check if msg.includes(“love”)
console.log(msg.includes("love")); //true



// Statements and Semicolons
//1. Remove semicolon and check if code still runs.
//let a = 10
//it will run without any error
//2. Combine two statements in one line and see if it breaks.
// let a = 10; let b = 20;
//it will run without any error
//3. Write 3 console.log statements without semicolons and predict output.
console.log("Hello")
console.log("World")
console.log("!")



//Comments
//1. Write your name as a single-line comment.
//Deep Sandilya
//2. Write a 3-line comment explaining what your code does.
// This code is a simple JavaScript program that logs "Hello", "World", and "!" to the console.
// It is used to demonstrate the use of console.log statements without semicolons.
//3. Hide one console.log using comment and check output.
// console.log("Hello")



// Expressions vs Statements
// 1. Type 5 + 10 (expression).
//2. Type let x = 10; (statement).
//3. Which one gives a value immediately?
//expression gives a value immediately
//statement does not give a value immediately
// 4. Try: let y = (5 + 10) * 2; console.log(y)
let multi = (5 + 10) * 2;
console.log(multi); //40
// 5. Write one line explaining the difference between both.
//ChatGPT said:An expression produces a value immediately, while a statement performs an action but doesn’t directly return a value.



// Data Types
// 1. let age = 25; let name = “Harsh”; let isStudent = true; let skills = [“JS”,“HTML”]; let user = { city: “Bhopal” }; let x = null; let y; let z = Symbol(“id”)
// 2. Write typeof for each variable.
console.log(typeof(age)); //number
console.log(typeof(name)); //string
console.log(typeof(isStudent)); //boolean
console.log(typeof(skills)); //object
console.log(typeof(user)); //object
console.log(typeof(x)); //object
console.log(typeof(y)); //undefined
console.log(typeof(z)); //symbol
//3. Change one value and recheck typeof.
//change age to string
age = "25";
console.log(typeof(age)); //string
//4. Try adding a number and string together.
console.log(age + 5); //255



//Special Values
// 1. Log 1 / 0, 0 / 0, Number(“abc”), undefined + 1
//2. Write what appears (Infinity, NaN, etc.)
console.log(1 / 0); //Infinity
console.log(0 / 0); //NaN
console.log(Number("abc")); //NaN
console.log(undefined + 1); //NaN
//3. Write one line explaining when to use null vs undefined.
//null is used to represent the intentional absence of any object value.
//undefined is used to represent the unintentional absence of any value.



//Primitive vs Reference
//1. let x = 5; let y = x; y = 10; console.log(x, y)
//x = 5, y =10
// 2. let obj1 = { name: “Harsh” }; let obj2 = obj1; obj2.name = “Sheryians”; console.log(obj1.name)
//obj1.name = Sheryians
//3. Observe which one changes together.
//object that is assigned to obj2 also changes because it is a reference to the same object in memory.
//4. Draw memory boxes on paper to visualize difference.
//Primitive:   a → [10]    b → [10]     (separate boxes)
//Reference:   obj1 → [0x001] ↘
//                        { name: "Sheryians" }
 //             obj2 → [0x001] ↗