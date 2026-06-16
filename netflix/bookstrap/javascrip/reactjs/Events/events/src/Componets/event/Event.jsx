import React from "react";
import { useState } from "react";

const Event = () => {
  const[state,setSate]=useState();
  const[number,setnumber]=useState(100);


    const getAlert = () => {
        alert("this alert ");
        
    };
    const getIncreament=() =>{
      setnumber(number+1);
         
        };
   const getDcreament=() =>{
    
    if(number>0){
      setnumber(number-1);
    }
     
         
        };

  return (
    <>
      <h1>This is Event Page</h1>
      <button onClick={getAlert}>get Alert</button>
       <button onClick={getIncreament}>increament</button>
       <h1>Number:{number}</h1>
       <button onClick={getDcreament}>decreament</button>
    </>
  );
};

export default Event;
