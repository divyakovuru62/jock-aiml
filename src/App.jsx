import { useState } from "react";
import "./App.css";

function App() {

  const [joke, setJoke] = useState(

   "JOCK GANERATE HERE"

  );

  const generateJoke = async () => {
    const response = await fetch("https://icanhazdadjoke.com/", {
      headers: {
        Accept: "application/json",
      },
    });

    const data = await response.json();
    setJoke(data.joke);
  };

  return (
    <div className="container">

      <h1>Welcome to a Rondam Joke Generator</h1>

      <div className="content">

        <img
          src="https://img.freepik.com/premium-psd/3d-avatar-3d-cartoon-character-3d-cute-girl-avatar-smiling-girl-with-glasses-png-illustration-web_532044-919.jpg?w=360"
          alt="girl"
          className="avatar"
        />

        <div className="jokeBox">
          <p>{joke}</p>

          <button onClick={generateJoke}>
            Click here
          </button>
        </div>

        <img
          src="https://png.pngtree.com/png-clipart/20241127/original/pngtree-creative-boys-avatar-png-image_17327785.png"
          alt="boy"
          className="avatar"
        />

      </div>
    </div>
  );
}

export default App;