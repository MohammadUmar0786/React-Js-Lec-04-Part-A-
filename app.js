import React from "react";
import ReactDOM from "react-dom/client";

// In JSX, JS expressions are allowed but not any js statements
// Means, only direct string, number and array values
// Example:-

let MyHobbies = ["Playing games, ", " Coding, ", "& Music"]

function greet(name,age){
return <h1>Hello Coder Army, My name is {name}, & I'm {age } year's old. I like {MyHobbies}.</h1>;
}

const Rootreact = ReactDOM.createRoot(document.getElementById("root"));
Rootreact.render(greet("Umar",23)); // Direct greet fn call while rendering with some argument values.