import { Routes, Route, Link } from "react-router-dom";
import Inicio from "./inicio";
import Multiplicar from "./multiplicar";
import Dividir from "./dividir";
import "./App.css";

function App() {
  return (
    <div>
      <nav className="menu">
        <Link to="/">Início</Link>
        <Link to="/multiplicar">Multiplicar</Link>
        <Link to="/dividir">Dividir</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/multiplicar" element={<Multiplicar />} />
        <Route path="/dividir" element={<Dividir />} />
      </Routes>
    </div>
  );
}

export default App;
