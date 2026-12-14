
# Academic Weather

## Identificação do aluno

- Nome: Caio Guilherme Ramos de Brito
- Matrícula: 01522119
- Disciplina: Web Coding
- Atividade: Extra - Segunda Chamada

## Descrição do projeto

O Academic Weather é uma aplicação web Full Stack desenvolvida para consultar informações meteorológicas reais de diferentes cidades, utilizando a API pública Open-Meteo.

O objetivo do projeto é aplicar os conhecimentos de desenvolvimento frontend, backend, consumo de APIs e integração entre sistemas.

## Funcionalidades

- Pesquisa de cidades pelo nome.
- Seleção de cidades entre os resultados encontrados.
- Consulta de temperatura atual.
- Consulta de sensação térmica.
- Consulta de umidade relativa.
- Consulta da velocidade do vento.
- Exibição da condição climática.
- Exibição da data e horário dos dados.
- Ícones meteorológicos dinâmicos.
- Dashboard responsivo.
- Tratamento de erros.

## Tecnologias utilizadas

### Backend

- Python
- Flask
- Flask-CORS
- Requests

### Frontend

- React
- JavaScript
- HTML
- CSS
- Vite

### Controle de versão

- Git
- GitHub

## Requisitos para execução

Ambiente utilizado no desenvolvimento:

- Windows
- Python 3.12.10
- Node.js 26.13.1
- npm 11.20.0
- Git 2.56.0
- Vite 8.4.3
- Conexão com a internet

Os gerenciadores de pacotes utilizados são pip e npm.

## Instalação do projeto

Clone o repositório:

```powershell
git clone https://github.com/Caiogui2001/academicWheater.git
```

Entre na pasta do projeto:

```powershell
cd academicWheater
```

## Configuração e execução do backend

Entre na pasta backend:

```powershell
cd backend
```

Crie o ambiente virtual:

```powershell
python -m venv venv
```

Instale as dependências:

```powershell
.\venv\Scripts\python.exe -m pip install -r requirements.txt
```

Execute o servidor Flask:

```powershell
.\venv\Scripts\python.exe app.py
```

O backend estará disponível em:

http://127.0.0.1:5000/

Mantenha esse terminal aberto.

## Configuração e execução do frontend

Abra outro terminal na pasta principal do projeto.

Entre na pasta frontend:

```powershell
cd frontend
```

Instale as dependências:

```powershell
npm.cmd install
```

Execute o frontend:

```powershell
npm.cmd run dev
```

Acesse a aplicação pelo navegador:

http://localhost:5173/

Os servidores frontend e backend devem permanecer em execução simultaneamente.

## Arquitetura da aplicação

O frontend desenvolvido em React realiza requisições HTTP ao backend Flask.

O backend consulta a API externa Open-Meteo, processa as informações recebidas e retorna os dados em formato JSON para o frontend.

Fluxo de comunicação:

React -> Flask -> Open-Meteo

O frontend não realiza consultas diretamente à API externa.

## Endpoints da API

### Pesquisa de cidades

GET /api/cidades?cidade=Recife

Responsável por pesquisar cidades e retornar informações de localização.

### Consulta meteorológica

GET /api/clima?latitude=-8.05389&longitude=-34.88111&cidade=Recife&pais=Brasil

Responsável por consultar os dados meteorológicos da localização selecionada.

## API externa

O projeto utiliza a Open-Meteo para obter dados meteorológicos reais.

A API permite consultas gratuitas para uso não comercial, sem necessidade de chave de acesso, respeitando seus termos de utilização.

Documentação oficial:

- Site: https://open-meteo.com/
- Geocoding API: https://open-meteo.com/en/docs/geocoding-api
- Weather Forecast API: https://open-meteo.com/en/docs

## Estrutura do projeto

```text
academicWheater/
├── backend/
│   ├── .gitignore
│   ├── app.py
│   └── requirements.txt
├── frontend/
│   ├── .gitignore
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
├── LICENSE
└── README.md
```

## Licença

Este projeto utiliza a MIT License.

## Finalidade acadêmica

Projeto desenvolvido para a disciplina de Web Coding, com o objetivo de demonstrar a integração entre frontend, backend e APIs externas.
