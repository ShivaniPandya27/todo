import React, { useState } from "react";

const Counter=()=>{
    const [count, serCount]=useState(0);

    const increment=()=>{
        serCount(count+1);
    }    

    return(
        <>
            <h1>{count}</h1>
            <button className="counerBtn" onClick={increment}>Increment</button>
        </>
    )
}
export default Counter;