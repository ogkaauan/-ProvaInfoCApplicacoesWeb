import { useState } from "react";
import "./styles/dividir.scss";

function Dividir() {
  const [n1, setN1] = useState("");
  const [n2, setN2] = useState("");
  const [resultado, setResultado] = useState(null);

  function calcular() {
    if (n2 == 0) {
      setResultado("Erro: divisão por zero!");
    } else {
      setResultado(Number(n1) / Number(n2));
    }
  }

  return (
    <div className="page-container">
      <h2>Exercício B - Divisão</h2>
      <p>Informe os valores nos campos abaixo para calcular a divisão deles</p>

      <div className="form-box">
        <label>Número 01</label>
        <input type="number" value={n1} onChange={(e) => setN1(e.target.value)} />

        <label>Número 02</label>
        <input type="number" value={n2} onChange={(e) => setN2(e.target.value)} />

        <button onClick={calcular}>Calcular</button>
      </div>

      {resultado !== null && (
        <p className="resultado">Resultado: {resultado}</p>
      )}
    </div>
  );
}

export default Dividir;
