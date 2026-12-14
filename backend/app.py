from flask import Flask, jsonify, request
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)
app.json.ensure_ascii = False

condicoes = {
    0: "Céu limpo",
    1: "Predominantemente limpo",
    2: "Parcialmente nublado",
    3: "Nublado",
    45: "Nevoeiro",
    48: "Nevoeiro com geada",
    51: "Garoa leve",
    53: "Garoa moderada",
    55: "Garoa intensa",
    56: "Garoa congelante leve",
    57: "Garoa congelante intensa",
    61: "Chuva leve",
    63: "Chuva moderada",
    65: "Chuva forte",
    66: "Chuva congelante leve",
    67: "Chuva congelante forte",
    71: "Neve leve",
    73: "Neve moderada",
    75: "Neve intensa",
    77: "Grãos de neve",
    80: "Pancadas de chuva leves",
    81: "Pancadas de chuva moderadas",
    82: "Pancadas de chuva fortes",
    85: "Pancadas de neve leves",
    86: "Pancadas de neve fortes",
    95: "Tempestade",
    96: "Tempestade com granizo leve",
    99: "Tempestade com granizo forte"
}


@app.route("/")
def inicio():
    return jsonify({"mensagem": "Academic Weather API funcionando!"})


@app.route("/api/cidades")
def buscar_cidades():

    cidade = request.args.get("cidade", "").strip()

    if not cidade:
        return jsonify({"erro": "Informe uma cidade"}), 400

    url = "https://geocoding-api.open-meteo.com/v1/search"

    parametros = {
        "name": cidade,
        "count": 10,
        "language": "pt",
        "format": "json"
    }

    try:
        resposta = requests.get(url, params=parametros, timeout=10)
        resposta.raise_for_status()
        dados = resposta.json()

        if not isinstance(dados, dict):
            return jsonify({"erro": "Resposta invalida da API"}), 502

        cidades = dados.get("results", [])

        if not cidades:
            return jsonify({"erro": "Cidade nao encontrada"}), 404

        return jsonify(cidades)

    except (requests.RequestException, ValueError):
        return jsonify({"erro": "Falha na consulta externa"}), 502

@app.route("/api/clima")
def consultar_clima():

    latitude = request.args.get("latitude", type=float)
    longitude = request.args.get("longitude", type=float)
    cidade = request.args.get("cidade", "")
    pais = request.args.get("pais", "")

    if latitude is None or longitude is None:
        return jsonify({"erro": "Informe as coordenadas"}), 400

    if not (-90 <= latitude <= 90 and -180 <= longitude <= 180):
        return jsonify({"erro": "Coordenadas invalidas"}), 400

    url = "https://api.open-meteo.com/v1/forecast"

    parametros = {
        "latitude": latitude,
        "longitude": longitude,
        "current": "temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code",
        "timezone": "auto",
        "temperature_unit": "celsius",
        "wind_speed_unit": "kmh"
    }

    try:
        resposta = requests.get(url, params=parametros, timeout=10)
        resposta.raise_for_status()
        dados = resposta.json()

        clima = dados["current"]

        return jsonify({
            "cidade": cidade,
            "pais": pais,
            "temperatura": clima["temperature_2m"],
            "sensacao_termica": clima["apparent_temperature"],
            "umidade": clima["relative_humidity_2m"],
            "vento": clima["wind_speed_10m"],
            "codigo_clima": clima["weather_code"],
            "condicao": condicoes.get(clima["weather_code"], "Desconhecida"),
            "horario": clima["time"]
        })

    except (requests.RequestException, ValueError, KeyError, TypeError):
        return jsonify({"erro": "Falha ao consultar o clima"}), 502

if __name__ == "__main__":
    app.run(debug=True)