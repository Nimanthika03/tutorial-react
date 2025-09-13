// import { useState } from "react";

// function StateComp() {
//     const [value, setValue] = useState(0);

//     //function increment() {
//     //    setValue(value + 1);
//     // }

//     return(
//         <div>
//             <h1>Value: {value}</h1>
//             <button onClick={() => setValue(value + 1)}>Increment</button>
//             <button onClick={() => setValue(value - 1)}>Decrement</button>
//         </div>
//     );
// }
// export default StateComp;

import React from 'react'
import { useState } from 'react'


export default function StateComp() {
    const [value, setValue] = useState(0);
  return (
    <div>
      <h1>Value: {value}</h1>
      <button onClick={()=>setValue(value+1)}>Increment</button>
      <button onClick={()=>setValue(value-1)}>Decrement</button>
        <button onClick={()=>setValue(0)}>Reset</button>
        <button onClick={()=>setValue(value*2)}>Double</button>

    </div>
  )
}