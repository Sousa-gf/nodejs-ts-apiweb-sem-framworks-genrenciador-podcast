# Podcast Menager

### Descrição

Um app ao estilo Netflix, aonde possa centralizar diferentes episodios
podcasts separados por categoria

### Dominio

Podcasts feitos em video

### Features

- Listar os episodios podcasts em sessões de categorias
  - [saude, fitness, mentalidade, humor]
- Filtar episodios por nome de podcast

## Como

#### Feature:

- Listar os episodios podcasts em sessões de categorias

### Como vou implementar:

Vou retornar em uma api rest (json) o nome do podcast,
nome do episodio, imagem de capa, link, category

GET: retortna Lista de episodios

```js
[
{
    podcastName: "flow",
    episode: "CBUM - Flow # 319",
    videoId: "pQSuQmUfS30",
    cover: "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=pQSuQmUfS30"
    category: ["saúde", "bodybuilder", "esporte"]
},
{
    podcastName: "flow",
    episode: "RUBENS BARRICHELO - Flow # 339",
    videoId: "4KDGTdiOV4I",
    cover: "https://i.ytimg.com/vi/4KDGTdiOV4I/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=4KDGTdiOV4I"
    category: ["esporte", "corrida"]
},
]
```

GET: retortna Lista de episodios baseado em parametro enviado pelo cliente do nome do podcast
