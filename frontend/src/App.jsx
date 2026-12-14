import { useState } from "react";
import "./App.css";

function App() {

  const [cidade, setCidade] = useState("");
  const [clima, setClima] = useState(null);
  const [cidades, setCidades] = useState([]);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function buscarCidades() {

    setErro("");
    setCidades([]);
    setCarregando(true);

    try {

      const resposta = await fetch(
        `http://127.0.0.1:5000/api/cidades?cidade=${encodeURIComponent(cidade)}`
      );

      const dados = await resposta.json();

      if (!resposta.ok) {
        setErro(dados.erro);
      } else {
        setCidades(dados);
      }

    } catch {
      setErro("Erro ao conectar com o servidor");
    } finally {
      setCarregando(false);
    }
  }
  async function consultarClima(item) {

  setErro("");
  setClima(null);
  setCarregando(true);

  try {

    const parametros = new URLSearchParams({
      latitude: item.latitude,
      longitude: item.longitude,
      cidade: item.name,
      pais: item.country || "Não informado"
    });

    const resposta = await fetch(
      `http://127.0.0.1:5000/api/clima?${parametros}`
    );

    const dados = await resposta.json();

    if (!resposta.ok) {
      setErro(dados.erro);
    } else {
      setClima(dados);
    }

  } catch {
    setErro("Erro ao consultar o clima");
  } finally {
    setCarregando(false);
  }
}

  return (
    <div>
      <h1>Academic Weather</h1>

      <p>Consulte o clima da sua cidade</p>

      <input
        type="text"
        placeholder="Digite uma cidade"
        value={cidade}
        onChange={(e) => setCidade(e.target.value)}
      />

      <button onClick={buscarCidades}>
        Pesquisar
      </button>

      {carregando && <p>Carregando...</p>}

      {erro && <p>{erro}</p>}

      {cidades.map((item) => (
        <div key={item.id}>
          <button
            onClick={() => consultarClima(item)}
            disabled={carregando}
          >
            {item.name} - {item.admin1} - {item.country}
          </button>
        </div>
      ))}
      {clima && (
        <div>
          <h2>{clima.cidade} - {clima.pais}</h2>

          <p>Temperatura: {clima.temperatura} °C</p>

          <p>Sensação térmica: {clima.sensacao_termica} °C</p>

          <p>Umidade: {clima.umidade}%</p>

          <p>Vento: {clima.vento} km/h</p>

          <p>Condição: {clima.condicao}</p>

          <p>Horário: {clima.horario}</p>
        </div>
      )}
    </div>
  );
}

export default App;