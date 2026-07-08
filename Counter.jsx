import {useState} from 'react';
function Counter(){
    var increment2=()=>{setCount(count+1)}
    var decrement2=()=>{setCount(count-1)}
    const [count,setCount]=useState(0)
    function increment1(){
        setCount(count+1)
    }
    function decrement1(){
        setCount(count-1)
    }
    return(<div>
        <h1 style={{color:"purple"}}>Leela Purnima</h1>
        <h1 style={{color:"greenyellow"}}>{count}</h1><br/>
        <button onClick={()=>{setCount(count+1)}}  style={{color:"palegreen",backgroundColor:"red"}}>Increment</button><br/>
        <button onClick={()=>{setCount(count-1)}} style={{color:"palegreen",backgroundColor:"red"}}>Decrement</button><br/>
        <button onClick={increment1} style={{color:"palegreen" ,backgroundColor:"red"}}>Increment1</button><br/>
        <button onClick={decrement1} style={{color:"palegreen", backgroundColor:"red"}}>Decrement1</button><br/>
        <button onClick={increment2} style={{color:"palegreen", backgroundColor:"red"}}>Increment2</button><br/>
        <button onClick={decrement2} style={{color:"palegreen", backgroundColor:"red"}}>Decrement2</button><br/>
    </div>)
}
export default Counter;