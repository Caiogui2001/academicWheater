from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/")
def inicio():
    return jsonify({"mensagem": "Academic Weather API funcionando!"})

if __name__ == "__main__":
    app.run(debug=True)