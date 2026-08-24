import "./App.css";
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Personajes from "./pages/Personajes";

function App() {
  const [modoOscuro, setModoOscuro] = useState(true);

  return (
    <div className={modoOscuro ? "app dark-mode" : "app light-mode"}>
      <BrowserRouter>
        <Navbar
          modoOscuro={modoOscuro}
          setModoOscuro={setModoOscuro}
        />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/personajes" element={<Personajes />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;