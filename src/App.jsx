import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [descricao, setDescricao] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [unitario, setUnitario] = useState("");
  const [itens, setItens] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("LISTA_ORCAMENTO")) || [];
    setItens(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("LISTA_ORCAMENTO", JSON.stringify(itens));
  }, [itens]);

  const adicionarItem = () => {
    if (!descricao || !quantidade || !unitario) {
      alert("Preencha todos os campos!");
      return;
    }

    const novoItem = {
      id: Date.now(),
      descricao,
      quantidade: parseInt(quantidade),
      unitario: parseFloat(unitario),
    };

    setItens([...itens, novoItem]);
    setDescricao("");
    setQuantidade("");
    setUnitario("");
  };

  const excluirItem = (id) => {
    setItens(itens.filter((item) => item.id !== id));
  };

  const totalGeral = itens.reduce(
    (acc, item) => acc + item.quantidade * item.unitario,
    0
  );

  return (
    <div className="orcamento-container">
      <h2>Orçamento</h2>

      <div className="input-container">
        <input
          type="text"
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
        <input
          type="number"
          placeholder="Qtd"
          value={quantidade}
          onChange={(e) => setQuantidade(e.target.value)}
        />
        <input
          type="number"
          placeholder="Unitário"
          value={unitario}
          onChange={(e) => setUnitario(e.target.value)}
        />
        <button onClick={adicionarItem} className="add-btn">+</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Descrição</th>
            <th>Qtd</th>
            <th>Unitário</th>
            <th>Total</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {itens.map((item) => (
            <tr key={item.id}>
              <td>{item.descricao}</td>
              <td>{item.quantidade}</td>
              <td>R$ {item.unitario.toFixed(2)}</td>
              <td>R$ {(item.quantidade * item.unitario).toFixed(2)}</td>
              <td>
                <button
                  onClick={() => excluirItem(item.id)}
                  className="delete-btn"
                >
                  ❌
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="total-geral">
        <strong>Total Geral: R$ {totalGeral.toFixed(2)}</strong>
      </div>
    </div>
  );
}

export default App;
