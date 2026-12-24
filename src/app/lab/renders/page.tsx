"use client";

import {useState} from "react";

//experiment 1 :parent with 2 children
function ChildOne(){
    console.log("render:childOne");
    return <p>Child one Rendered.</p>
}
function ChildTwo(){
    console.log("Render:childTwo");
    return <p> Child Two Rendered.</p>
}

function ExperimentOne(){
    console.log("render:ExperimentOne");
    const [count,setCount] = useState(0);
    
    return (
        <section>
            <h2>Experiment 1: Parent Re-rendering</h2>
            <p>Count: {count}</p>
            <button onClick ={()=> setCount(count+1)}>Increment Button</button>
            <button onClick = {()=> setCount(count-1)}>Decrement Button</button> 

            <ChildOne />
            <ChildTwo />
        </section>
    );
}

//experiment 2 :same state value
function ExperimentTwo() {
    console.log("render: Experiment2");

    const [count,setCount]= useState(0);

    return(
        <section>
            <h2>Experiment 2: Same State Update</h2>
            <p>Count: {count}</p>

            <button onClick = {()=>setCount(count)}>Set Same Button</button>
        </section>
    );
}

//experiment 3: Multiple state Value;

function ExperimentThree() {
    console.log("render:Experiment3");

    const [count,setCount] = useState(0);

    function directUpdates() {
        setCount(count+1);
        setCount(count+1);
        setCount(count+1); 
    }

    function functionalUpdates() {
        setCount((c)=>c+1);
        setCount((c)=>c+1);
        setCount((c)=>c+1);
    }

    return (
        <section>
            <h2>Experiment 3: Multiple Updates</h2>
            <p>Count:{count}</p>

            <button onClick = {directUpdates}>Direct Update (+1)</button>

            <button onClick = {functionalUpdates}>Functional Update(+3)</button>

            <button onClick = {()=>setCount(0)}>Reset</button>
        </section>
    );
}

//Experiment 4:Array Mutation vs copy.

function ExperimentFour() {
    console.log("render:Experiment4");

    const [items,setItems] = useState(["coffee","tea"]);

    function mutationArray(){
        items.push("Juice");
        setItems(items);
    }

    function copyArray(){
        setItems([...items,"Milk"]);
    }
    return (
        <section>
            <h2>Experiment 4:Array Mutation</h2>
            <p>Items:</p>

            <ul>
                {items.map((item,index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

            <button onClick = {mutationArray}>Mutate with Push()</button>
            <button onClick = {copyArray}>Copy with spread</button>

            <button onClick = {()=>setItems(["coffee","Tea"])}>Reset Array</button>
        </section>
    );
}

//Experiment 5:state inside a child
function StatefulChild() {
    console.log("render:StatefulChild");

    const [count,setCount] =useState(0);

    return (
        <div>
            <p>Child Count :{count}</p>
            <button onClick = {()=>{setCount(count+1)}}>Update Child State</button>
        </div>
    );
}
function OtherChild(){
    console.log("render:OtherChild");

    return <p>Other Child</p>
}
function ExperimentFive() {

    console.log("Render: ExperimentFive");

    return (
        <section>
            <h2>Experiment 5 : State Inside Child</h2>

            <StatefulChild />
            <OtherChild/>
        </section>
    );    
}

//main page

export default function RendersPage(){
    console.log("render:RenderPages");

    return (
        <main style={{padding:"30px",maxWidth:"900px",margin:"auto"}}>
            <h1>React Re-render Lab</h1>
            <p>Open browser DevTools → Console to observe component renders.</p>

            <ExperimentOne />
            <hr />

            <ExperimentTwo />
            <hr />

            <ExperimentThree />
            <hr />

            <ExperimentFour />
            <hr />

            <ExperimentFive />

        </main>
    );
}