// Using ES6 module

export const PI = 3.1422;
export function getCircumference(radius){
    return 2 * PI * radius;
}

export function getArea(radius){
    return 2 * PI * Math.pow(radius,2);
}

export function getVolume(radius){
    return (4/3) * PI * Math.pow(radius,3);
}


// New js learning file

// synchronic and asynchronics


function task1(callBack){
    setTimeout(() => {console.log("Task 0 completed")
    callBack()},3000);
    
}
function check(){
console.log("Task 1 completed");
console.log("Task 2 completed");
console.log("Task 3 completed");
console.log("Task 4 completed");
}
task1(check);


// error

try{
    console.log("Hey");
}
catch(error){
    console.error(error);
}

finally{
    console.log("You are done with this code")
}
// Doing my own try and catch with a user input

function Run(){
    try{
    let number = document.getElementById("numberTest").value

    if(number < 10){
        throw new Error( "Number is too low"); 
     }
     
     else if(number > 20){
        throw new Error("Number is too high");
     }

     else{
        document.getElementById("resultTesting").innerHTML = `You are collecting ${number} eggs 
        ${new Date()} `
     }

    }

    catch(error){
        document.getElementById("resultTesting").innerHTML = error;
    }
}
document.getElementById("Run").addEventListener("click",Run);
// Dom (Dcoument Object Model)
document.title = "A good begining"
document.body.style.backgroundColor = "red";
console.dir(document);

const userName = "";
const greeting_User = document.getElementById("greeting-User");

greeting_User.innerHTML += userName === "" ? " Guest" :  userName

/* Element Selectors
getElementById,getElementByClassName,getElementByTagName,querySelector(),querySelectorAll() */
const my_heading = document.getElementById("my-Heading");
my_heading.style.color = "yellow"
// ByClassName
const my_Class = document.getElementsByClassName("fruits");
my_Class[0].style.backgroundColor = "yellow"
my_Class[1].style.textAlign = "center"

for(let myclass of my_Class){
    myclass.style.color = "blue"
}
Array.from(my_Class).forEach(fruit =>
    fruit.style.fontSize = "30px"
)
// ByTagName

let h3Elements = document.getElementsByTagName("h3");
for(let h3Element of h3Elements){
    h3Element.style.color = "white"
};
let liElements = document.getElementsByTagName("li");

for(let liElement of liElements){
    liElement.style.backgroundColor = "lightgreen"
};

Array.from(liElements).forEach(animal  => 
    animal.style.fontFamily = "impact"
);
// querySelector only picks the first element

const foods = document.querySelector(".fruits");
foods.style.textShadow = "2px 2px 1px red";

//querySelectorAll picks nodeList

const animals = document.querySelectorAll("li");
animals.forEach(animal => {
    animal.style.color = "green";
})

// Dom Navigation
// firstElementChild, lastElementChild, nextElementSibling , previousElementSibling
// parentElement , children.

// firstElementChild
const Dom_Navigation = document.querySelectorAll(".Dom-Navigation #aves li");

Dom_Navigation[0].style.backgroundColor = "white";


const element = document.getElementById("pices");
const firstChild = element.firstElementChild;
firstChild.style.fontSize = "30px";

const ulElement = document.querySelectorAll("ul");
ulElement.forEach(ulelement =>{
   const UlElements =  ulelement.firstElementChild;
   UlElements.style.color = "blue";
})
// lastElementChild

const ulElementLast = document.getElementById("aves");
const lastChild  = ulElementLast.lastElementChild;
lastChild.style.listStyleType = "none";

const pickLast = document.getElementsByTagName("ul");

Array.from(pickLast).forEach( pickLasts =>{
   const lastElement =  pickLasts.lastElementChild;
   lastElement.style.textShadow = "2px 1px 1px yellow";
   lastElement.style.color = "red"
})
// nextElementSibling
const elementSibling = document.getElementById("toys");
const nextBrother =  elementSibling.nextElementSibling;
nextBrother.style.textAlign = "center";
nextBrother.style.color = "purple";


//previousSibling
const elementPrevious = document.getElementById("ice-cream");
const previousBrother = elementPrevious.previousElementSibling;
previousBrother.style.textAlign = "right";

//parentElement
const elementParent = document.getElementById("goat");
const parent = elementParent.parentElement;
parent.style.textAlign = "center";
parent.style.fontSize = "20px";
parent.style.border = "4px solid black"

const elementParent2 = document.getElementById("hawk");
const parentHawk = elementParent2.parentElement;
parentHawk.style.textAlign = "center";
parentHawk.style.fontSize = "40px";
parentHawk.style.fontFamily = "verdena";

//children
const elementChildren = document.getElementById("pices");
const childrenElement = elementChildren.children;
Array.from(childrenElement).forEach(child =>{
    child.style.textAlign = "center";
    child.style.color = "gray";
    child.fontSize = "40px";
    child.fontFamily = "impact";
    
})
// Adding and changing html element using javascript
const newH1 = document.createElement("h1");
newH1.textContent = "I love Javascript";
newH1.id = "myH1";
newH1.style.color = "blue";
newH1.style.textAlign = "center";
//document.body.append(newH1); // add after all html element in the body
//document.body.prepend(newH1); //add before all html element  in the body
document.getElementById("box1").append(newH1);//add the newH1 to box 1 after all element
//document.getElementById("box1").prepend(newH1);//add the newH1 to box 1 before all element
//const box1 = document.getElementById("box1");
//document.getElementById("space").insertBefore(newH1,box1);//adding the newH1 between the boxes

// using querySelectorAll to add newH1 between the box;
 
//const boxes =  document.querySelectorAll(".box")
//document.getElementById("space").insertBefore(newH1,boxes[0])

// removing a created element
document.getElementById("box1").removeChild(newH1);

// contination
const newListItem = document.createElement("li");
newListItem.textContent = "Roles-Royce";
newListItem.id = "Roles-Royce";
newListItem.style.color = "white";
newListItem.style.backgroundColor = "black"
newListItem.style.fontWeight = "bold"
//document.body.append(newListItem);
//document.body.prepend(newListItem);
//document.getElementById("greatCars").append(newListItem);
//document.getElementById("greatCars").prepend(newListItem);
//const bently = document.getElementById("bently");
//document.getElementById("greatCars").insertBefore(newListItem,bently);
const Cars = document.querySelectorAll("#greatCars li");
document.getElementById("greatCars").insertBefore(newListItem,Cars[0])
//document.getElementById("greatCars").removeChild(newListItem);
