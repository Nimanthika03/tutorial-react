import { useEffect } from "react";

function EffectComp() {
    const [value, setValue] = useState(0);
    const [count, setCount] = useState(0);
    useEffect(() => {
        document.title = `You clicked ${value} times`;
    });
    // useEffect(() => {
    //     setEffect(() => count + 1);
    // });

    return(
        <div>
            <h1>Value: {value}</h1>
            <button onClick={() => setValue(value + 1)}>Increment</button>
            <button onClick={() => setValue(value - 1)}>Decrement</button>
            <h2>Count: {count}</h2>
            <button onClick={() => setCount(count + 1)}>Increase Count</button>
        </div>
    );

}