import { useState } from "react";
import "./App.css";
import UserInput from "./componnts/UserInput";
import Counter from "./componnts/Counter";
import ToDo from "./componnts/ToDo";
import ApIIntegration from "./componnts/APIIntegration";

function App() {

  return (
    <div className="app">
      <div className="card">
        <ToDo />
      </div>

      <div className="card">
        <UserInput />
      </div>

      <div className="card">
        <Counter />
      </div>

      <div className="card">
        <ApIIntegration />
      </div>
    </div>
  );
}

export default App;