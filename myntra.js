// Myntra Project (not dynamically created)

import React from "react";
import ReactDOM from "react-dom/client";

function Card(props){
    return(
    <div style={{border:"2px solid black"}}>
        <img src="https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/15557590/2022/2/18/a88d594a-0184-4042-baad-01c2d7874cec1645166286136-Roadster-Men-Shirts-4091645166285596-1.jpg" height="200px" width="200px" ></img>
        <div style={{textAlign:"center"}}>
            <h2>{props.item}</h2>
            <h1>{props.offer}</h1>
            <h2>Shop now</h2>
        </div>
    </div>  
    )
}

function App(){
    return (
    // header
    // main
    <div style={{display:"flex", flexWrap:"wrap", gap:"10px"}}>

        <Card item="Shirt" offer= "20-30% OFF"/> 
        <Card item="T-Shirt" offer= "30-40% OFF"/>
        <Card item="Pant" offer= "10-20% OFF"/> 
        <Card item="Lower" offer= "20-50% OFF"/>
        <Card item="Paijama" offer= "10-30% OFF"/> 
        <Card item="Baniyan" offer= "30-40% OFF"/>
        <Card item="Cap" offer= "10-30% OFF"/> 
        <Card item="Kurta" offer= "30-60% OFF"/>
        
    </div>
    // footer

    )
}

// Render
const Reactroot = ReactDOM.createRoot(document.getElementById("root"));
Reactroot.render(App());

