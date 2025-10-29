# 🎧 Podcast Manager

Um aplicativo no estilo **Netflix**, criado para **centralizar episódios de podcasts em vídeo** e organizá-los por categorias.  
O objetivo é oferecer uma experiência intuitiva para explorar, filtrar e assistir diferentes podcasts de forma simples e centralizada.

---

## 🧠 Descrição

O **Podcast Manager** permite que o usuário visualize uma lista de episódios organizados por categoria e também pesquise episódios de um podcast específico.

### 🎬 Domínio

Podcasts em **formato de vídeo** (ex: YouTube).

### 🚀 Features

- Listar episódios de podcasts separados por categorias:
  - _Saúde_, _Fitness_, _Mentalidade_, _Humor_, entre outras.
- Filtrar episódios pelo **nome do podcast**.
- Retornar dados em formato **JSON** através de uma **API REST**.

---

## ⚙️ Como Funciona

### 🔹 Feature: Listar episódios de podcasts por categoria

O endpoint retorna uma lista de episódios com as seguintes informações:

- `podcastName` → nome do podcast
- `episode` → título do episódio
- `videoId` → ID do vídeo (YouTube, por exemplo)
- `cover` → imagem de capa
- `link` → URL do vídeo
- `category` → lista de categorias relacionadas

### 🔹 Feature: Filtrar episódios pelo nome do podcast

O cliente pode enviar um parâmetro na URL para buscar episódios de um podcast específico.

---

## 🧩 Exemplo de Resposta da API

```json
[
  {
    "podcastName": "Flow",
    "episode": "CBUM - Flow #319",
    "videoId": "pQSuQmUfS30",
    "cover": "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg",
    "link": "https://www.youtube.com/watch?v=pQSuQmUfS30",
    "category": ["saúde", "bodybuilder", "esporte"]
  },
  {
    "podcastName": "Flow",
    "episode": "RUBENS BARRICHELO - Flow #339",
    "videoId": "4KDGTdiOV4I",
    "cover": "https://i.ytimg.com/vi/4KDGTdiOV4I/maxresdefault.jpg",
    "link": "https://www.youtube.com/watch?v=4KDGTdiOV4I",
    "category": ["esporte", "corrida"]
  }
]
```

## 🛠️ Estrutura do Projeto

```bash
podcast-manager/
├── controllers/
│   └── podcasts-controller.js
├── routes/
│   └── routes.js
├── utils/
│   └── http-methods.js
├── app.ts
└── package.json
```

## 💻 Exemplo de Implementação (app.ts)

```ts
import * as http from "http";
import {
  getFilterEpisodes,
  getListEpisodes,
} from "./controllers/podcasts-controller.js";
import { Routes } from "./routes/routes.js";
import { HttpMethod } from "./utils/http-methods.js";

export const app = async (
  request: http.IncomingMessage,
  response: http.ServerResponse
) => {
  const baseURL = request.url?.split("?")[0];

  if (request.method === HttpMethod.GET && baseURL === Routes.LIST) {
    await getListEpisodes(request, response);
  }

  if (request.method === HttpMethod.GET && baseURL === Routes.EPISODE) {
    await getFilterEpisodes(request, response);
  }
};
```

## 🧪 Endpoints

| Método | Rota              | Descrição                             |
| ------ | ----------------- | ------------------------------------- |
| GET    | `/episodes`       | Retorna todos os episódios            |
| GET    | `/episodes?name=` | Filtra episódios pelo nome do podcast |

## 🧰 Tecnologias Utilizadas

- Node.js
- TypeScript
- HTTP nativo (sem frameworks)
- Arquitetura REST

## 🔮 Futuras Implementações

- Banco de dados (MongoDB ou PostgreSQL)
- Interface Web (Frontend)
- Sistema de autenticação e favoritos
- API para upload e gerenciamento de podcasts

## 👨‍💻 Autor

Gabriel Sousa
GitHub(https://github.com/Sousa-gf)
LinkedIn(https://www.linkedin.com/in/gabriel-sousa-1381b91b0/)
