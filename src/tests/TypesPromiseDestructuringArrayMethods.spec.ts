import {test,expect} from '@playwright/test';

test('leaarn promise',async(page) => {
// await allows you to wait for a Promise inside async function. It pauses the execution of the async function until the Promise is resolved or rejected, and then resumes the execution with the resolved value or throws an error if the Promise is rejected.
// async function returns a promise  eg; promise<sting>
   // a promise can resolve or reject (error/fails)

//parallel promises - when operations are independentPromise.all();
const [users, products] = await Promise.all([getUsers(), getProducts()]);

// Variables
const username = 'Phani'; // when you dont reassin the variable
let count = 0; count = 2; //  when the variable will change

// Objects - represents entities with properties and methods
const user = {
    username: 'phani',
    password: 'Password123',
    role: 'admin'
};
console.log(user.username);
console.log(user['username']);
page.getByRole('button', { name: 'Submit' }).click();  // PW options are objects too. here 2nd argument

//Destructuring 
const { username, role } = user; // instead of const username = user.username, const role = user.role

  async ({ page }) => { //Take the page property from the object provided to this function
test('test', async ({ page, context, browser, request }) => { // take page, request from  Playwright's fixture object

    // Functions  - parameters are placeholders where as arguments are actual values passed to function 
    function login() { console.log('Logging in...'); }  // normal function
    function login(username: string): boolean { return true; } // function with parameter
    const login = (username: string) => { console.log(`Logging in as ${username}...`); } // arrow function
    async funtion login(username: string): Promise<void> {} // playwright funtion with types and promise
function login(username:string, password;string, rememberMe: boolean =true){} // default parameter
function login(username:string, password?: string){} // optional parameter
function login(...users: string[]) { users.forEach(user => console.log(user.userName))} // rest parameter - allows you to pass a variable number of arguments to a function. It collects all remaining arguments into an array.  Eg: login('user1', 'user2', 'user3')  users = ['user1', 'user2', 'user3']
// method is a function that is a property of an object.  Eg: user.login()  where login is a method of user object

    // Types of typescript  common types:  string, number, boolean, array, tuple, enum, any, void, null, undefined, never, object
    const username:string = 'Phani'; // string
    const users = ['Phani', 'John', 'Mary'];  // array of strings or
    const users:string[] = ['Phani', 'John', 'Mary'];  // array of strings or
    const users: Array<string> = ['Phani', 'John', 'Mary'];  // array of strings
    const users = [    // array of objects
    {
        username: 'admin@test.com',
        role: 'admin'
    },
    {
        username: 'manager@test.com',
        role: 'manager'
    }
];
users.forEach(user => console.log(user.username));   // foreach loop for array

//map() transforms every element and returns a new array.
const numbers = [1, 2, 3];
const doubled = numbers.map(number => number * 2);
console.log(doubled);  // Output: [2, 4, 6]
const userNames = users.map(user => user.username);
console.log(userNames);  // Output: ['admin@test.com', 'manager@test.com', 'customer@test.com']

const evenNumbers = numbers.filter(number => number % 2 === 0); //returns array of matching elements from an array
const admin = users.find(user => user.role === 'admin'); //find() returns the first matching element in an array or undefined
// === checks both value and type. == checks only value. 1 == '1' is true, but 1 === '1' is false

constructor(private page: Page) {} // is shorthand form of constructor

// Interface with optional parameters and arrays are commonn in test automation

})