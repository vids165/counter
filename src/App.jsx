import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 5);
  };
   const decrement = () => {
    if(count > 0) {
       setCount(count - 5);
    }
   };

   const reset =() => {
    setCount(0);
   };

   return (
    <div className="container">
      <h1>Counter App</h1>

      <h2>{count}</h2>

      <button onClick={increment}>
        Increment
      </button>

      <button onClick={decrement}>
        Decrement
      </button>

      <button onClick={reset}>
        Reset
      </button>

      <p>You clicked {count} times</p>
    </div>
   );
}

export default App;