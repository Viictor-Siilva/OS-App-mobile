# 🛠️ Ordens de Serviço App

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-1B1F23?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

App mobile simples de controle de **ordens de serviço** (mini CRM), feito em **React Native + Expo**. Permite cadastrar, listar, editar e excluir chamados de clientes, com status (Aberto, Em andamento, Concluído) e persistência local via `AsyncStorage`.

Projeto inspirado no dia a dia de suporte técnico: cada "ordem" guarda cliente, equipamento e problema relatado — igual a uma ficha real de atendimento.

## ✨ Funcionalidades

- Listagem de ordens de serviço com status colorido
- Criação de novas ordens
- Edição de ordens existentes
- Exclusão com confirmação
- Persistência local (os dados continuam salvos ao fechar o app)

## 🚀 Como rodar

Pré-requisitos: [Node.js](https://nodejs.org) instalado e o app **Expo Go** no celular (ou emulador Android/iOS configurado).

```bash
# instalar dependências
npm install

# iniciar o projeto
npx expo start
```

Depois é só escanear o QR Code com o app **Expo Go** (Android/iOS) ou pressionar `w` para abrir no navegador.

## 📁 Estrutura do projeto

```
ordens-servico-app/
├── App.js                      # Navegação principal
├── src/
│   ├── screens/
│   │   ├── HomeScreen.js       # Lista de ordens de serviço
│   │   └── FormScreen.js       # Criar/editar ordem
│   ├── components/
│   │   ├── OrderCard.js        # Card de cada ordem na lista
│   │   └── StatusBadge.js      # Badge de status colorido
│   └── storage/
│       └── ordersStorage.js    # Funções de CRUD com AsyncStorage
```

## 🔧 Possíveis melhorias futuras

- [ ] Filtro por status
- [ ] Busca por nome de cliente
- [ ] Sincronização com backend (API REST ou Supabase)
- [ ] Autenticação de técnicos
- [ ] Exportar ordens em PDF

## 📄 Licença

Projeto livre para fins de estudo e portfólio.
