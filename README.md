# Lamborghini Garage

Aplicativo mobile desenvolvido com **React Native** e **Expo** que exibe um catálogo interativo de carros Lamborghini. O projeto consome uma API pública da [Digital Innovation One (DIO)](https://github.com/digitalinnovationone/fake-data-api-lamborghini) para listar modelos, preços e imagens, permitindo navegar entre os veículos disponíveis.

## Sobre o projeto

O app apresenta uma tela de garagem (`GarageScreen`) com um card central (`CardView`) que mostra:

- Logo da Lamborghini
- Nome e marca do veículo selecionado
- Imagem do carro (carregada via URL remota)
- Preço com navegação entre modelos (`<<` e `>>`)
- Botão de compra estilizado

Os dados são obtidos em tempo de execução pela API fake da DIO. O usuário pode percorrer **10 modelos** (IDs de 1 a 10), alternando entre eles pelos controles de preço.

## Principais tecnologias

| Tecnologia | Uso no projeto |
|------------|----------------|
| [React Native](https://reactnative.dev/) | Interface mobile multiplataforma |
| [Expo](https://expo.dev/) (~54) | Toolchain, build e execução do app |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática e segurança no código |
| [React](https://react.dev/) (19) | Componentes e hooks (`useState`, `useEffect`) |
| [Axios](https://axios-http.com/) | Requisições HTTP à API de carros |
| [@expo/vector-icons](https://icons.expo.fyi/) | Ícones (AntDesign) no botão de compra |

## Estrutura do projeto

```
lamborghini/
├── App.tsx                 # Ponto de entrada do app
├── index.ts                # Registro do componente raiz
├── src/
│   ├── api/
│   │   └── getCars.ts      # Integração com a API
│   ├── Constants/
│   │   └── car.ts          # URLs da API e dos assets
│   ├── components/
│   │   ├── CardView/       # Card principal do veículo
│   │   ├── buyButton/      # Botão "Buy This"
│   │   └── Divider/        # Separador visual
│   └── screens/
│       └── GarageScreen/   # Tela principal da garagem
└── assets/                 # Ícones, logo e splash
```

## Pré-requisitos

Antes de rodar o projeto, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (versão LTS recomendada)
- [npm](https://www.npmjs.com/) (incluído com o Node.js)
- [Expo Go](https://expo.dev/go) no celular (opcional, para testar no dispositivo físico)
- [Android Studio](https://developer.android.com/studio) ou [Xcode](https://developer.apple.com/xcode/) (opcional, para emuladores)

## Como executar

1. **Clone o repositório** (se ainda não tiver o código local):

   ```bash
   git clone <url-do-repositorio>
   cd lamborghini
   ```

2. **Instale as dependências**:

   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento**:

   ```bash
   npm start
   ```

   Ou use os atalhos específicos por plataforma:

   ```bash
   npm run android   # Abre no emulador/dispositivo Android
   npm run ios       # Abre no simulador iOS (somente macOS)
   npm run web       # Abre no navegador
   ```

4. **Escaneie o QR Code** exibido no terminal com o app **Expo Go** (Android/iOS) ou pressione a tecla correspondente no terminal para abrir no emulador.

> **Nota:** O app depende de conexão com a internet para carregar os dados e imagens da API da DIO.

## API utilizada

- **Dados dos carros:** `https://digitalinnovationone.github.io/fake-data-api-lamborghini/api/lamborghini.json`
- **Imagens:** `https://digitalinnovationone.github.io/fake-data-api-lamborghini/assets/{id}.png`

## Scripts disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm start` | Inicia o Expo Dev Server |
| `npm run android` | Executa no Android |
| `npm run ios` | Executa no iOS |
| `npm run web` | Executa na web |

## Licença

