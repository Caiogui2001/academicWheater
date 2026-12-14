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
      setCidades([]);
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
        <div className="painel-clima">

          <h2>📍 {clima.cidade} - {clima.pais}</h2>

         <div className="temperatura">
          {clima.codigo_clima === 0 ? "☀️" :
          clima.codigo_clima <= 2 ? "🌤️" :
          clima.codigo_clima === 3 ? "☁️" :
          clima.codigo_clima >= 95 ? "⛈️" :
          clima.codigo_clima >= 71 && clima.codigo_clima <= 77 ? "❄️" :
          clima.codigo_clima >= 85 ? "❄️" :
          clima.codigo_clima <= 48 ? "🌫️" : "🌧️"}

          {clima.temperatura} °C
        </div>

          <p className="condicao">{clima.condicao}</p>

          <div className="cards">

            <div className="card">
              <span>🌡️ Sensação térmica</span>
              <h3>{clima.sensacao_termica} °C</h3>
            </div>

            <div className="card">
              <span>💧 Umidade</span>
              <h3>{clima.umidade}%</h3>
            </div>

            <div className="card">
              <span>💨 Velocidade do vento</span>
              <h3>{clima.vento} km/h</h3>
            </div>

            <div className="card">
              <span>🕒 Data e horário</span>
              <h3>{clima.horario.replace("T", " ")}</h3>
            </div>

          </div>

        </div>
      )}
    </div>
  );
}

export default App;