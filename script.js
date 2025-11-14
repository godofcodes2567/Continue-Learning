// Class inheritance

class Vehicle{
    moves = true
    wheel = 4
    Gear = 1
    drive(){
        console.log(` This ${this.name} drives at ${this.speed} km/h`);
    }
    speeds(){
        console.log(`This gear ${this.Gear} is the minimum speed of ${this.name} which is ${this.speed} km/h`);
    }
    
}
class Buggati extends Vehicle{
    name = "Buggati"
    speed = 20
}
class Ferrari extends Vehicle{
    name = "Ferrari"
    speed = 300
    boost(){
        console.log(`This ${this.name} removes fire from engine when boost is activated`)
    }
}
const buggati = new Buggati();
const ferrari = new Ferrari();

buggati.drive();
ferrari.drive();
buggati.speeds();

console.log(`This ${ferrari.name} has ${ferrari.wheel} wheels ${ferrari.boost()}`);

// Using the super keyword to access the parent constructor in the child class

class Pices {
    constructor(name,feed){
        this.name = name,
        this.feed = feed;
    }
    swim(){
        console.log(`${this.name} swims very fast after feeding` + `on ${this.feed}`)
    }
}
class CatFish extends Pices{
    constructor(name,Habitat,feed){
        super(name,feed),
        this.Habitat = Habitat;
    }
    boost(speed){
        console.log(super.swim()),
        console.log(`This ${this.name} swim at ${speed}km/h minimum `)
    }
}
class Tilapia extends Pices{
    constructor(name,Habitat,feed){
        super(name,feed)
        this.Habitat = Habitat;
    }
    swam(speed){
        console.log(super.swim()),
        console.log(`This ${this.name} swim at ${speed}km/h minimum`)
    }
}

const catfish = new CatFish("Cat-Fish","Fresh Water","Baked-Blood")
const tilapia = new Tilapia("Tilapias","Fresh/Salt water","Fried tilapia")

catfish.boost(40);
tilapia.swam(100);
//



class Animal{
    alive = true
    grow = true
    constructor(name,age){
        this.name = name,
        this.age = age;
    }
    move(speed){
        console.log(`That is why it can move at ${speed} km/h`)
        
    }
}
class Eagle extends Animal{
    constructor(name,age,flyspeed){
        super(name,age);
        this.flyspeed = flyspeed
        
    }
    fly(){
        console.log(`This ${this.name} is ${this.age} years old`)
        super.move(this.flyspeed);

        console.log(`This ${this.name} is ${this.age} years old`)
        super.move(this.runspeed);
        
 if(this.age >= 0 && this.age <= 50){

    console.log(`${this.grow} ${this.name} can still grow from ${this.age} - 50 years old`)

     if(this.age >= 0 || this.age <= 45){
        console.log(`${this.name} can stil fly at ${this.age} kmh from ${this.age} - 45 years`)

        }

    else{
        console.log(`This ${this.name} is already too old to fly at ${this.flyspeed} kmh`)
        }
 }

    else{
        console.log(`${this.grow = false} This ${this.name} can't grow again`)
        }

 }
       
    }

class Ape extends Animal{
    constructor(name,age,runspeed){
    super(name,age);
    this.runspeed = runspeed
    }

    run(){
        console.log(`This ${this.name} is ${this.age} years old`)
        super.move(this.runspeed);

        if(this.age >= 0 && this.age <= 50){

        console.log(`${this.grow} ${this.name} can still grow from ${this.age} - 50 years old`)

            if(this.age >= 0 || this.age <= 45){
            console.log(`${this.name} can stil run at ${this.age} kmh from ${this.age} - 45 years`)

            }

            else{
            console.log(`This ${this.name} is already too old to run at ${this.age} kmh`)
            }
    }

    else{
        console.log(`${this.grow = false} This ${this.name} can't grow again`)
    }

    }
       
        
    }


class Whale extends Animal{
    constructor(name,age,swimSpeed){
        super(name,age)
        this.swimSpeed = swimSpeed
    }
    swim(){
        console.log(`This ${this.name} is ${this.age} years old`)
        super.move(this.swimSpeed);
        
        if(this.age >= 0 && this.age <= 50){
        console.log(`${this.grow} ${this.name} can still grow from ${this.age} - 50 years old`)
        }
         else{
        console.log(`${this.grow = false} This ${this.name} can't grow again`)
    }
    if(this.age >= 0 && this.age <= 45){
            console.log(`${this.name} can stil swim at ${this.swimSpeed} kmh at ${this.age}years old`)

          }

        else{
            console.log(`This ${this.name} is already too old to swim at ${this.age} kmh`)
            }
    }

    
       
    }

const eagle = new Eagle("Eagle",23,"23")
console.log(eagle.name,eagle.age,eagle.alive,eagle.grow,)


const ape = new Ape("Ape",0,"0")
ape.run();
console.log(`${ape.age} years old`)

const whale = new Whale("Blue-tuna",100,49)
whale.swim()

// setter and getter
// setter can be used to validate and also use to update value
//getter is use to read

class PhoneNumber{
    #contact
    constructor(contact){
       this.#contact = contact
    }
    get contact(){
        return this.#contact
    }
    set contact(newContact){
        this.#contact = newContact;
    }
}
const phonenumber = new PhoneNumber(.08032331063)
console.log(phonenumber.contact)

phonenumber.contact = "00909090909"
console.log(phonenumber.contact)




class Rectangle{
    constructor(length,breadth){
        this.length = length
        this.breadth = breadth
    }

    set length(newLength){
        if(newLength > 0){
            this._length = newLength
        }
        else{
            console.error(`Make sure you enter a valid and positive number`)
        }
    }

    set breadth(newBreadth){
        if(newBreadth > 0){
           this._breadth = newBreadth
        }
        else{
            console.error(`Make sure you enter a valid and positive number`)
        }
    }
    get length(){
        return this._length;
    }
    get breadth(){
        return this._breadth;
    }
    get area(){
        return this._length * this._breadth
    }

    
}

const rectangle = new Rectangle(4,5)
console.log(rectangle.length)
console.log(rectangle.breadth)
console.log(rectangle.area)


class Triangle{
    #base
    #height
    constructor(base,height){
        this.#base = base
        this.#height = height
    }
    set base(newBase){
        if(newBase > 0){
            this.#base = newBase;
        }
        else{
            console.error("Must be a positive integar");
        }
    }
    set height(newHeight){
        if(newHeight > 0 ){
            this.#height = newHeight;
        }
        else{
            console.error("Must be a positive number");
        }
    }
    get base(){
        return this.#base
    }
    get height(){
        return this.#height;
    }
}

const triangle = new Triangle(12,12);
console.log(triangle.base)
console.log(triangle.height)


class Person{
    #firstName
    #lastName
    #age
        constructor(firstName,lastName,age){
            this.firstName = firstName
            this.lastName = lastName
            this.age = age
        }
        set firstName(newFirstName){
            if(typeof newFirstName === "string" && newFirstName.length > 0){
                this.#firstName = newFirstName
            }
            else{
                console.error("Name must be a string")
                console.error("Name must be more than 0 character")
            }
        }
        set lastName(newLastName){
            if(typeof newLastName === "string" && newLastName.length > 0){
                this.#lastName = newLastName
            }
            else{
                console.error("Name must be a string")
                console.error("Name must be more than 0 character")
            }
        }
        set age(newAge){
            if(typeof newAge === "number" && newAge > 0){
                this.#age = newAge
            }
            else{
                console.error("make sure you enter a positive character")
            }
        }
        get firstName(){
            return this.#firstName
        }
        get lastName(){
            return this.#lastName
        }
        get age(){
            return this.#age
        }
        get fullname(){
            return `My name is ${this.#firstName} ${this.#lastName} i am ${this.#age} years old`
        }
}

const person = new Person("Testimony","Olorunfemi",19)

console.log(person.firstName)
console.log(person.lastName)
console.log(person.age)
console.log(person.fullname)

// Using destructuring 
// To swap two variables values
let x = 12;
let y = 15;

[x,y] = [y,x]

console.log(x,y)

// To swap two array values

const colors = ["red","green","blue","yellow"];

[colors[0],colors[3]] = [colors[3],colors[0]]
console.log(colors)
console.log(colors[0]);
console.log(colors[1]);
console.log(colors[2]);
console.log(colors[3]);

// Assign an array element to a variable

const footballers = ["Messi","Neymar","Ronaldo","De-bruyne"]

const [firstFootballer,secondFootballer,...otherFootballers] = footballers;

console.log(firstFootballer);
console.log(secondFootballer);
console.log(otherFootballers);

// Extracting from an object

const personTestimony = {
    firstName: "Testimony",
    lastName:"Olorunfemi",
    age: 19,
    job: "BlockChain-Developer"

}

const personMarvelous = {
    firstName: "Marvelous",
    lastName:"John",
    age: 16,
    job: "unemployed"

}
const {firstName,lastName,age,job} = personTestimony;
console.log(firstName);
console.log(lastName);
console.log(age);
console.log(job);

// destructuring in a function parameter

const Tigers = {
    firstName: "Tiger",
    lastName: "Muumm",
    age: 12,
    job:"hunting"
}
const TigerDad = {
    firstName: "Tigerer",
    lastName: "Daadd",
    age: 16,
    job:"mating"
}

const displayName = ({firstName,lastName,age,job}) => {
    console.log(`Surname:${firstName} Name:${lastName}`);
    console.log(`age:${age} job:${job}`)
}

displayName(Tigers)

// Nested Object
const Actor ={
    firstName: "Jumong",
    lastName: "Natoshi",
    age: 30,
    hobbies: ["Eating","Cooking","Acting"],
    country: {
        Addres: "14,Shiba-Inu street",
        City:"Seoul-Tokyo",
        Country:"South-korea, Japan"
    }
}

console.log(Actor.firstName,Actor.lastName);
console.log(Actor.country.Country)

for(const property in Actor.country){
    console.log(Actor.country[property])
}

class PersonAnimal{
    constructor(name,age,...address){
        this.name = name,
        this.age = age,
        this.address = new Address(...address)
    }

}


class Address{
    constructor(street,city,country){
        this.street = street,
        this.city = city,
        this.country = country;
    }
}

const person1 = new PersonAnimal("Kingkong",23,"123,bush street"
                            ,"Kong-Forest","Bush-Virginia")

const person2 = new PersonAnimal("Panda",18,"125,bush street"
                            ,"Kong-Forest","Bush-Virginia")

const person3 = new PersonAnimal("Zimba",10,"001,bush street"
                            ,"Zimba-Forest","Bush-Virginia")

console.log(person1.name,person3.age,person3.address.city)

// Array of object

const fruits = [
        {name: "apple", color: "red", calories: 3, juice: "Biggie-Apple"},
        {name: "orange", color: "orange", calories: 40,juice: "orange-juice"},
        {name: "banana", color: "off-white", calories:10, juice: "BanaJU"},
        {name:"coconut",color:"white",calories:59,juice:"coco-drink"},
        {name:"grape",color:"purple",calories:1000,juice:"grappie"}

]
//fruits.push({name:"pineapple",color: "yellow", calories:303, juice: "pine-juice"})
//fruits.pop();
//fruits.splice(2,3);
fruits.forEach( element => {console.log(element.calories);
})

const fruitName = fruits.map(fruit => fruit.name);
console.log(fruitName);
const whiteFruits = fruits.filter(fruit => fruit.calories > 10);
console.log(whiteFruits);


const maxCallories = fruits.reduce((previousCal,nextCal) => 
                                    nextCal.calories > previousCal.calories
                                     ? nextCal : previousCal);
console.log(maxCallories);


const minCalories = fruits.reduce((before,after) => after.calories < before.calories ?
                                                    after : before);
console.log(minCalories);

const longestColor = fruits.reduce((former,later) => former.color.length > later.color.length ?
                                                    former: later);
console.log(longestColor)  

const shortestColor = fruits.reduce((a,b) => a.color.length < b.color.length ?
                                             a : b )
console.log(shortestColor.color)   

// Using the sort method

const parrot = ["African-Gray","Macaw","Cockatoo","Lovebird"]

parrot.sort((a,b) => b.localeCompare(a));
console.log(parrot)

const parrotNumbers = [2,4,1,10,3,7,8,12,4,34];

parrotNumbers.sort((a,b) => a-b);
console.log(parrotNumbers);

const Family = [
    {name: "Micheal", age:65 , state: "Oyo-state", Networth: 100000},
    {name: "Marvelous", age:16 , state: "Ogun-state", NetWorth: 10000},
    {name: "Muyiwa", age:25 , state: "Osun-state", NetWorth: 1000000},
    {name: "Moyinoluwa", age:25 , state: "Osun-state", NetWorth: 10000000},
    {name: "Favour", age:23, state: "Ondo-state", NetWorth: 1000000},
    {name: "Ilerioluwa", age:19 , state: "Osun-state", NetWorth: 10000000000},
    {name: "Opeyemi", age:20 , state: "Osun-state", NetWorth: 10000000},
    {name: "Molade", age:53 , state: "Osun-state", NetWorth: 99999999999000000}
]

Family.sort((a,b) => a.NetWorth - b.NetWorth);

console.log(Family);

// fisher - yates method random shuffle

const jokerCards = ["A",2,3,4,5,6,7,8,9,10,"J","Q","K"];

shuffle(jokerCards);
console.log(jokerCards)

function shuffle(array){
    for( let i = array.length - 1; i >  0 ; i--){
        const random = Math.floor(Math.random() * (i + 1));
       [array[i],array[random]] = [array[random],array[i]];
    }
    
}

// Doing my own shuffle project
const resultShuffle = document.getElementById("resultShuffle");
const shuffleBtn = document.getElementById("shuffleBtn");

// creating a full deck
const deck = ["L","D","S","C"];

const deckValues = ["A",2,3,4,5,6,7,8,9,10,"J","Q","K"];
let myCards = [];
// setting the image card arrangment
deck.forEach(deck => {
    deckValues.forEach(deckValues =>{
        myCards.push(`${deckValues}${deck}`);
    })
})

// shuffle function

function shuffleCard(array){
    let copy = [...array];
    for(let i = copy.length - 1; i > 0; i--){
        const randomCard = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[randomCard]] = [copy[randomCard], copy[i]];
    }
    return copy;
}

// Making shuffled image 
function displayCard(cards){
    resultShuffle.innerHTML = " ";
    cards.forEach(card =>{
        const img = document.createElement("img");
        img.src = `Cards images/${card}.jpg`;

        img.alt = card;
        resultShuffle.appendChild(img);
    })

}

shuffleBtn.addEventListener("click",()=>{
    const shuffleds = shuffleCard(myCards);
    displayCard(shuffleds);
    //I never understand somethings here reference to the future KingOfCode
}
)

//Date object
// year, month, day, hour , minutes, seconds, miliseconds
const date = new Date(2006,3,26,7,50,33,12);
const dates = new Date("2025-09-04T08:00:00Z");
const dated = new Date(2000000000000000);
const newDate = new Date();
// using get method
const year = newDate.getFullYear();
const month = newDate.getMonth();
const day = newDate.getDate();
const hours = newDate.getHours();
const minutes = newDate.getMinutes();
const seconds = newDate.getSeconds();
const milliseconds = newDate.getMilliseconds();


console.log(newDate);


console.log(dated);

console.log(dates);
console.log(date);

console.log(year);
console.log(month);
console.log(day);
console.log(hours);
console.log(minutes);
console.log(seconds);

// Using Set method
const birthday = new Date();
birthday.setFullYear(2006);
birthday.setMonth(3);
birthday.setDate(26);

console.log(birthday);
// Using date for comparison
const date1 = new Date("2025-11-31");
const date2 = new Date("2026-01-01");

if(date1 > date2){
    console.log("Happy New Year");
}
else{
    console.log("Next year is new year")
}
// Closure;

function outer(){
    let message = "I can't give you food ooo";

    function inner(){
        console.log(message);
    }
    return inner();
}
outer();

function createCounter(){
    let count = 0;

    function increase(){
        count++
        console.log(`Number counted is ${count}`);
    }
    function currentCount(){
        console.log(`current count is ${count}`)
    }
    return {increase,currentCount};
}

const countNumber = createCounter();
countNumber.increase();
countNumber.increase();
countNumber.increase();
countNumber.increase();
countNumber.increase();

countNumber.currentCount();

// Creating a point game using a closure

function gameOfPoints(){
    let score = 0;

    function increasePoints(points){
        score += points;
        console.log(`+${points}pts`);
    }
    function decreasePoints(points){
        score -= points;
        console.log(`-${points}pts`);
    }
    function getScore(){
        return score;
    }
    return {increasePoints,decreasePoints,getScore};
}
const game = gameOfPoints();
game.increasePoints(12);
game.decreasePoints(2);
console.log(`The current score is ${game.getScore()}`);

// setTimeOut and clearTimeOut
let timeOutId = null
function startTime(){
  const result =  document.getElementById("GreetTime");

 timeOutId = setTimeout(() => result.innerHTML = `Hello it took me 3 seconds to greet you` +
  ` Today is  ${new Date()}`,3000)
  console.log("Started")

}
document.getElementById("startTime()").addEventListener("click",startTime);
function endTIme(){
    clearTimeout(timeOutId)
    document.getElementById("resultStop").innerHTML = "I can't continue your command";
    console.log("Ended")
}
document.getElementById("endTime()").addEventListener("click",endTIme);
// ES6 module
/*import {PI,getCircumference} from "./math.js";

console.log(PI);
const circumference = getCircumference(12);
console.log(circumference);
    */
function countMe(){
  let   count = 0
    function remember(){
    count++
  document.getElementById("countResult").innerHTML = count;
    }
    return {remember}
}
const counter = countMe();

 //setInterval(counter.remember,1000)

 // I CAME HERE FROM INDEX2.HTML
 // eventListner (event,callBack)

 const mySmiles = document.getElementById("smiles");
 /*
function changeColor(event){
    event.target.style.backgroundColor = "red";
    event.target.textContent = "Ouch! 😭";
}function for callBack

anonymous  function
 mySmiles.addEventListener("click",function(event){
        event.target.style.backgroundColor = "red";
        event.target.textContent = "Ouch! 😭";

 })
*/
// click event. arrpw function
/*
 mySmiles.addEventListener("click",(event) => {
        event.target.style.backgroundColor = "red";
        event.target.textContent = "Ouch! 😭";

 })

// mouseover event
mySmiles.addEventListener("mouseover",(event) =>{
    event.target.style.backgroundColor = "yellow";
    event.target.textContent = "Don't do it! 😟";
})
mySmiles.addEventListener("mouseout",(event)=>{
    event.target.style.backgroundColor = "lightseagreen";
    event.target.textContent = "Click me 😊";
})
//

*/

const myBtn = document.getElementById("myBtn");
myBtn.addEventListener("click",(event) => {
        mySmiles.style.backgroundColor = "red";
        mySmiles.textContent = "Ouch! 😭";

 })

// mouseover event
myBtn.addEventListener("mouseover",(event) =>{
   mySmiles.style.backgroundColor = "yellow";
    mySmiles.textContent = "Don't do it! 😟";
})
myBtn.addEventListener("mouseout",(event)=>{
    mySmiles.style.backgroundColor = "lightseagreen";
    mySmiles.textContent = "Click me 😊";
})

// keydown, keyup

document.addEventListener("keydown", event =>{
    console.log(`key down = ${event.key}`)
})
document.addEventListener("keyup", event =>{
    console.log(`key up = ${event.key}`)
})

//
const gameBoy = document.getElementById("gameBoy");
const movementAmount = 100;
let x_axis = 0;
let y_axis = 0;

document.addEventListener("keydown", (event)=>{
    gameBoy.textContent = "😋";
    gameBoy.style.backgroundColor = "gold";
})
document.addEventListener("keyup", (event)=>{
    gameBoy.textContent = "😒";
    gameBoy.style.backgroundColor = "lightblue";
})

document.addEventListener("keydown",(event)=>{
    event.preventDefault();
    if(event.key.startsWith("Arrow")){
        switch(event.key){
            case "ArrowUp":
                y_axis -= movementAmount;
                break;
            case "ArrowDown":
                y_axis += movementAmount;
                break;
            case "ArrowLeft":
                x_axis -= movementAmount;
                break;
            case "ArrowRight":
                x_axis += movementAmount;
                break;
        }
        gameBoy.style.top = `${y_axis}px`
        gameBoy.style.left = `${x_axis}px`
    }
})
// hiding an html element

const myHide = document.getElementById("myHide");
const carImage = document.getElementById("carImage");

myHide.addEventListener("click",(event)=>{

    if(carImage.style.visibility === "hidden"){

        carImage.style.visibility = "visible";
        myHide.textContent = "Hide";
    }

    else{
        carImage.style.visibility = "hidden";
        myHide.textContent = "Show";
    }
})
// Nodelist

let buttons = document.querySelectorAll(".myButtons");
/*
buttons.forEach(button => {
    button.style.backgroundColor = "green";
    button.textContent += "😊😊"
}
)
*/
//using event listner

buttons.forEach(button =>{
    button.addEventListener("click", event =>{
        event.target.style.backgroundColor = "green"
    })
})

buttons.forEach(button =>{
    button.addEventListener("mouseover",(event)=>{
        event.target.style.backgroundColor = "hsla(216, 100%, 50%, 0.93)"
    })
})
buttons.forEach(button =>{
    button.addEventListener("mouseout",(event)=>{
        event.target.style.backgroundColor = "hsla(216, 100%, 50%, 0.66)"
    })
}) 
const newButton = document.createElement("button");
newButton.textContent = "Button 5";
newButton.classList = "myButtons";
document.body.insertBefore(newButton,buttons[4]); 
document.body.removeChild(newButton);
console.log(buttons)

buttons = document.querySelectorAll(".myButtons");
// removing an element from the Dom and nodelist

buttons.forEach(button => {
    button.addEventListener("click",(event) => {
        event.target.remove();
    buttons = document.querySelectorAll("myButtons");
    console.log(buttons);
    })
})
// ClassList
//adding a class from css
// removing a class
const reusedClass = document.getElementById("reusedClass");
const buttoned = document.getElementById("classBtn");
buttoned.classList.add("enabled");
reusedClass.classList.add("enabled")
//buttoned.classList.remove("enabled");


// toggle removes if present and add if not present
reusedClass.addEventListener("mouseover",event =>{
    event.target.classList.toggle("hover")
})
reusedClass.addEventListener("mouseout",event =>{
    event.target.classList.toggle("hover");
})

buttoned.addEventListener("mouseover",event =>{
    event.target.classList.toggle("hover")
})
buttoned.addEventListener("mouseout",event =>{
    event.target.classList.toggle("hover");
})

// replace
reusedClass.addEventListener("click",(event)=>{
    //contains
    if(event.target.classList.contains("disabled")){
        reusedClass.textContent += "👍"
    }
    else{
        event.target.classList.replace("enabled","disabled")
    }
    
})

buttoned.addEventListener("click",(event)=>{
    //contains
    if(event.target.classList.contains("disabled")){
        buttoned.textContent += "👍"
    }
    else{
        event.target.classList.replace("enabled","disabled")
    }
    
})
// another one
let MyButtons = document.querySelectorAll(".MyButtons");
MyButtons.forEach(MyButton =>{
    MyButton.classList.add("enabled")
})
// remove
MyButtons.forEach(MyButton =>{
   // MyButton.classList.remove("enabled")
})
//toggle
MyButtons.forEach(MyButton =>{
    MyButton.addEventListener("mouseover",(event)=>{
        event.target.classList.toggle("hover")
    })
})

MyButtons.forEach(MyButton =>{
    MyButton.addEventListener("mouseout",(event)=>{
        event.target.classList.toggle("hover")
    })
})
// replace
MyButtons.forEach(MyButton =>{
    MyButton.addEventListener("click",(event)=>{
        //event.target.classList.replace("enabled","disabled")
    })
})
//contains

MyButtons.forEach(MyButton =>{
    MyButton.addEventListener("click", event =>{
        if( event.target.classList.contains("disabled")){
            event.target.textContent += "➡️";
        }
        else{
            event.target.classList.replace("enabled","disabled");

        }
    })
})
// CallBack hell is when you have too much nested callback leading to .... alot of errors


function task1(callBack){
    setTimeout(() =>{
        console.log("Task 1 complete")
        callBack();
    },2000)
}
function task2(callBack){
    setTimeout(() =>{
        console.log("Task 2 complete")
        callBack();
    },2000)
}
function task3(callBack){
    setTimeout(() =>{
        console.log("Task 3 complete")
        callBack();
    },2000)
}
function task4(callBack){
    setTimeout(() =>{
        console.log("Task 4 complete")
        callBack();
    },2000)
}

/*
task1(() =>{
    task2(() =>{
        task3(() =>{
            task4(() =>{
                console.log("Task completed")
            })
        })
    })
})
*/
// Promise to avoid callBack hell newPromise(resolve,reject)
// Wash your clothes
// Cook your food
// netflix and chill
// go to bed

function laundry(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            const laundryDone = true;
            if(laundryDone){
                resolve("I have finish washing my clothes");
            }
            else{
                reject("I didn't finish the laundry");
            }
        
    },5000)
    })
}
function cook(){
    return new Promise((resolve, reject) => {
         setTimeout(()=>{
            const cooked = true;
            if(cooked){
                resolve("I have finish cooking");
            }
            else{
                reject("You lazy human didn't cook");
            }
        
    },2000)
    })
}
function netflix(){
    return new Promise((resolve , reject)=>{
        setTimeout(()=>{
            const netflixed = true
            if(netflixed){
                resolve ("I am done watching netflix");
            }
            else{
                reject("I have no time to netflix and chill");
            }
    },3000)
    })
    
}
function bedTime(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const didsleep =  false
            if(didsleep){
                resolve("I am on my bed sleeping");
            }
            else{
                reject("Was too busy to sleep");
            }
    },8000)
    })
}
laundry().then(value =>{console.log(value); return cook()})
         .then(value =>{console.log(value); return netflix()})
         .then(value =>{console.log(value); return bedTime()})
         .then(value =>{console.log(value); console.log("All tasks are completed")})
         .catch(error =>{console.error(error)});

// async and await

function pushUp(){
    return new Promise((resolve,reject)=>{
        
     setTimeout(() =>{
        let pushUpDone = true
        if(!pushUpDone){
            reject ("You can't do the push ups")
        }
        else{resolve ("10 push ups done")}
    },4000)
        
    })

}
function sitUp(){
    return new Promise((resolve,reject)=>{
        
        setTimeout(()=>{
            const sitUpDone = true;
        if(!sitUpDone){
            reject ("You can't do the sit Ups")
        }
        else{ resolve ("15 sit ups")}
    },2000)
    })
    
}
function bathe(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            
            const batheDone = false;
         if(!batheDone){
            reject ("You couldn't take your bathe");
         }
      else{  resolve("A hot cool bathe done")}
    },5000)
    })
    
}

async function gymRoutine(){
    try{
    const pushUpDone = await pushUp();
    console.log(pushUpDone);

    const sitUpDone = await sitUp();
    console.log(sitUpDone);

    const batheDone = await bathe();
    console.log(batheDone);
    console.log("You finished your daily gym routine")
    }
    catch(error){
        console.error(error)
    }
}
gymRoutine();
//JSON
// converting js object to Json string(JSON.stringify) and json string  to js object(JSON.parse());

const JsonNames = `["Testimony","Adetola","Omoniyi","Ilerioluwa","Ibukunoluwa","Isreal","Olorunfemi","Akanbi"]`;
const JsonPersons = `{"name":"Testimony","age":20,"Occupation":["Blockchain-developer","Farmer"],
                "hobbies": ["reading","chess","math"], "IsEmployed": true}`
const JsonPeople = `[ {"name":"Testimony","age":20,"IsEmployed": true},
                 {"name":"Marvelous","age":16,"IsEmployed": true}, 
                 {"name":"Olorunfemi","age":22,"IsEmployed": true},
                 {"name":"John", "age":18,"IsEmployed": true}
                ]`
//const JsonStrings = JSON.stringify(people);
const jsObjects = JSON.parse(JsonNames)

console.log(JsonNames);
console.log(jsObjects);
// using fetch to access our json data;

fetch("names.json")
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error(error));

async function display(){
    try{
   const response = await  fetch("person.json")
   const value = await response.json();
   console.log(value)
    }
    catch(err){
        console.error(err)
    }

}
display();

fetch("people.json")
    .then(res => res.json())
    .then(datas => datas.forEach(data =>{
        console.log(data.isEmployed)
    }) )
    .catch(error => console.error(error));
