import React from "react";
import ReactDOM from "react-dom/client";

// Myntra Project (Right approach):

// Card generate => fn component:-
function Card(props){
    return(
    <div style={{border:"2px solid", textAlign:"center"}}>
        <img src="https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/15557590/2022/2/18/a88d594a-0184-4042-baad-01c2d7874cec1645166286136-Roadster-Men-Shirts-4091645166285596-1.jpg" width="200px" height="200px"></img>
        <div>
            <h2>{props.cloth}</h2>
            <h1>{props.offer}</h1>
            <h2>Shop now</h2>
        </div>
    </div>
    )
}

// Data generate
const arr = [{cloth:"Shirt", offer:"0-30% OFF"},{cloth:"T-Shirt", offer:"0-20% OFF"},{cloth:"Pant", offer:"0-22% OFF"}, {cloth:"Shorts", offer:"0-10% OFF"}, {cloth:"Skirts", offer:"10-40% OFF"}, {cloth:"Kurta", offer:"15-35% OFF"}];


function App(){
    // header
    // main

    return(
    <div style={{display:"flex", flexWrap:"wrap", gap:"10px"}}>
        {
            arr.map((value,index)=> <Card key={index} cloth={value.cloth} offer={value.offer}/>)
        }
    </div>

)  
  // footer
}

// Render
const Reactroot = ReactDOM.createRoot(document.getElementById('root'));
Reactroot.render(<App/>);