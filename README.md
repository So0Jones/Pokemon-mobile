# Pokémon Aleatório

Aplicativo mobile desenvolvido com **Ionic + Angular + TypeScript**, utilizando a PokéAPI para sortear e apresentar informações de Pokémon.

## Funcionalidades

- Duas telas acessíveis por abas.
- Sorteio de um ID inteiro entre 1 e 100 a cada consulta.
- Consumo da API `https://pokeapi.co/api/v2/pokemon/{id}`.
- Exibição da imagem, nome e peso do Pokémon.
- Conversão do peso de hectogramas para quilogramas (`weight / 10`).
- Indicador de carregamento e tratamento de erros.
- Estado independente em cada página.

## Tecnologias

- Ionic 8
- Angular 18
- TypeScript
- HttpClient
- RxJS (`Observable` e `subscribe()`)
- PokéAPI

## Requisitos

- Node.js (versão compatível com Angular 18)
- npm
- Ionic CLI

Instale o Ionic CLI, caso ainda não tenha:

```bash
npm install -g @ionic/cli
```

## Como executar

1. Extraia ou clone o repositório.
2. Entre na pasta do projeto:

```bash
cd pokemon-mobile
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor de desenvolvimento:

```bash
ionic serve
```

O navegador abrirá a aplicação. Para testar em uma tela mobile, utilize a ferramenta de dispositivos do navegador.

## Estrutura principal

```text
src/
├── app/
│   ├── services/
│   │   └── pokemon.service.ts
│   ├── home/
│   │   ├── home.page.ts
│   │   ├── home.page.html
│   │   ├── home.page.scss
│   │   └── home.module.ts
│   ├── outro-pokemon/
│   │   ├── outro-pokemon.page.ts
│   │   ├── outro-pokemon.page.html
│   │   ├── outro-pokemon.page.scss
│   │   └── outro-pokemon.module.ts
│   ├── tabs/
│   ├── app-routing.module.ts
│   └── app.module.ts
├── global.scss
└── main.ts
```

## API

A aplicação utiliza o endpoint:

`GET https://pokeapi.co/api/v2/pokemon/{id}`

Campos utilizados:
- `name`: nome do Pokémon.
- `weight`: peso em hectogramas.
- `sprites.front_default`: URL da imagem.

## Observação

O projeto utiliza arquitetura baseada em **NgModules**, conforme solicitado na atividade. Os dados exibidos são recebidos diretamente da PokéAPI; não são dados estáticos.
