import { useState } from "react";
import "./App.css";

function App() {
  const messages = [
    "Click the button to check weather...",
    "Detecting your Location...🗺️",
    "Collecting live weather data...☁️",
    "Connecting Satellite...📡",
    "Calling Aliens...👽",
    "Checking Swiggy discounts...🍒",
    "Almost done...✔️",
    "Just go outside and see the weather yourself !!!",
  ];

  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const handlechange = () => {
    setStep(1);
    setLoading(true);

    messages.forEach((_, index) => {
      setTimeout(() => {
        setStep(index);
        if (index === messages.length - 1) {
          setLoading(false); // Hide loader when done
        }
      }, index * 2000);
    });
  };

  return (
    <div className="container" >
      
     <div className="App">
       <h1>Weather Checker</h1>
      <p>{messages[step]}</p>

      {loading && <div className="loader"></div>}

      <div>
        <button onClick={handlechange} disabled={loading}>
          {loading ? "Checking..." : "Check Weather"}
        </button>
      </div>
     </div>
    </div>
  );
}

export default App;
