# Cadastro de Contatos (Exercício 01)

Este é um projeto desenvolvido em **React Native** utilizando o **Expo**, criado como exercício prático de desenvolvimento mobile. O aplicativo consiste em um formulário de cadastro de contatos que salva as informações em uma lista local e exibe os dados em formato de cartões (cards).

O projeto aborda conceitos fundamentais do React Native, como:
- Gerenciamento de estado com `useState`.
- Captura de dados com `TextInput`.
- Criação de componentes customizados (`RadioGroup` e `CustomToggle`).
- Renderização de listas otimizadas com `FlatList`.
- Validações simples de campos e caixas de seleção obrigatórias.

---

## 👤 Autor

Matheus Nogueira Albuquerque

---

## 🚀 Como testar este projeto na sua máquina

Siga o tutorial abaixo para baixar, instalar as dependências e rodar o projeto localmente.

### 1. Baixar o projeto (Git Clone)
Primeiro, você precisa clonar o repositório para o seu computador. Abra o terminal (ou prompt de comando) na pasta onde deseja salvar e digite:

```bash
git clone https://github.com/Nogz04/ProjetoReactNativeExpo.git
```

Em seguida, entre na pasta principal do projeto:
```bash
cd MeuApp
```

### 2. Baixar as dependências
Com o terminal aberto dentro da pasta `MeuApp`, rode o comando abaixo para instalar todas as bibliotecas necessárias para o projeto funcionar:

```bash
npm install
```

---

## 💻 Como Rodar o Projeto

Você tem duas maneiras principais de visualizar e testar este aplicativo pelo seu computador:

### Opção A: Rodar no Navegador (Web)
Esta é a forma mais rápida de testar o visual do aplicativo sem precisar de um celular ou emulador.
No terminal, dentro da pasta `MeuApp`, digite:

```bash
npm run web
```
*(Uma nova aba será aberta automaticamente no seu navegador padrão).*

### Opção B: Rodar no Emulador do Android Studio
Se você quiser simular a experiência real de um aplicativo de celular e já possui o Android Studio configurado:

1. Abra o **Android Studio**.
2. Vá em **Device Manager** e inicie o seu Emulador (clicando no botão de *Play*).
3. Após o celular virtual estar ligado e na tela inicial, volte ao seu terminal (na pasta do projeto) e digite:
   ```bash
   npm start
   ```
4. Quando aparecer o QR Code e o menu do Expo no terminal, pressione a tecla **`a`** no seu teclado.
5. O Expo instalará o aplicativo automaticamente dentro do celular virtual.

---

## 📁 Estrutura do Projeto

Para fins de organização, a arquitetura do projeto segue o seguinte padrão:
- `App.js`: Ponto de entrada do aplicativo e tela principal.
- `components/`: Pasta contendo componentes reutilizáveis para manter o código limpo.
  - `CustomToggle.js`: Componente visual customizado que simula um checkbox/switch.
  - `RadioGroup.js`: Componente visual customizado para seleção de opções únicas (Radio Buttons).
- `assets/`: Arquivos estáticos (ícones, fontes).

---

> **Desenvolvido com React Native & Expo**
