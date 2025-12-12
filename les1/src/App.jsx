import { useState } from "react";
import "./App.css";
import Num from "./Num.jsx";
import Btn from "./Btn.jsx";



function App() {
  const [num, setNum] = useState(0);
  return (
    <div className="App">
      <Num num={num} />
      <Btn setNum={setNum} num={num} />
    </div>
  );
}

export default App;