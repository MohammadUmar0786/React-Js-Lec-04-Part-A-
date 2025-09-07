// Function call in JXS format & props

import React from "react";
import ReactDOM from "react-dom/client";

// Props
const props = {
    name:"umar",
    age:"23",
    roles:["Coder, ", "Gamer & ", "Instructor"]
}

function Greet(props){
    return <h1>Hello my name is {props.name},& I'm {props.age} years's old
            & I'm a {props.roles} </h1>
}

// argument value pass & call fn in JSX format
const element1 = <Greet name="umar" age="23"/> // Call 

// Render work
const Reactroot = ReactDOM.createRoot(document.getElementById('root'));
Reactroot.render(element1);