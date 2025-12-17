import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [increaseBy, setIncreaseBy] = useState(1);

  // color logic
  const getColor = () => {
    if (count > 0) return "green";
    if (count < 0) return "red";
    return "black";
  };

  return (
    <div className="container">

      <h1>Counter App</h1>

      <h2 id="count" style={{ color: getColor() }}>
        {count}
      </h2>

      <div className="buttons">
        <button onClick={() => setCount(count + increaseBy)} id="increaseBtn">
          increase
        </button>

        <button onClick={() => setCount(0)} id="resetBtn">
          reset
        </button>

        <button onClick={() => setCount(count - increaseBy)} id="decreaseBtn">
          decrease
        </button>  

        
      </div> 

    <div className="buttons">
          <button onClick={() => setIncreaseBy(increaseBy + 1)} id="increaseBy">
            increaseBy
          </button>

             <h1>{increaseBy} </h1>

          <button onClick={() => setIncreaseBy(increaseBy - 1)} id="decreaseBy">
            decreaseBy
          </button>
      </div>
     

    </div>
  );
}

export default App;
