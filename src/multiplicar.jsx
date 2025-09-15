import { useState } from "react";
import "./styles/multiplicar.scss";

function Multiplicar() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState(0);

  function calcular() {
    setResultado(Number(num1) * Number(num2));
  }

  return (
    <div className="container">
      <h2>Exercício A - Multiplicação</h2>
      <p>Informe os valores nos campos abaixo para calcular a multiplicação deles</p>
      
      <div className="card">
        <label>Número 01</label>
        <input
          type="number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />

        <label>Número 02</label>
        <input
          type="number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />

        <button onClick={calcular}>Calcular</button>
      </div>

      <p className="resultado">Resultado: {resultado}</p>
    </div>
  );
}

export default Multiplicar;
