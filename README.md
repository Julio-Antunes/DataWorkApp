📱 DataWorkApp — Produtividade Inteligente

O DataWorkApp é um aplicativo de produtividade desenvolvido em React Native + Expo que permite ao usuário:

✔ Registrar tarefas
✔ Definir categorias (Trabalho, Estudo, Família, etc.)
✔ Marcar como concluída ou pendente
✔ Atribuir nível de estresse das atividades
✔ Acompanhar histórico diário
✔ Ver gráficos simples de desempenho
✔ Obter recomendações personalizadas
✔ Visualizar análise de estresse e produtividade
✔ Tudo salvo localmente usando AsyncStorage

Ideal para alunos, profissionais e usuários que desejam entender como organizam o próprio dia e como isso influencia o bem-estar.

🚀 Funcionalidades
✔ Registro de tarefas

Título

Categoria

Status (pendente/concluída)

Data/hora

Nível de estresse

Armazenamento automático com AsyncStorage

✔ Dashboard

Total de tarefas

Gráfico de progresso

Tarefas por categoria

Últimas atividades

Indicadores visuais para produtividade

✔ Histórico Diário

Lista de atividades separadas por dia

Mostrar nível de estresse

Atualiza automaticamente ao concluir tarefas

✔ Tela de Ações (Insights)

Produtividade geral

Categoria mais usada

Recomendações inteligentes

Análise de estresse

Botão para limpar histórico

✔ Armazenamento Local

Tudo é salvo no dispositivo usando:

AsyncStorage (Android/iOS)
localStorage (Web)

🧠 Tecnologias Utilizadas

React Native

Expo

React Navigation

AsyncStorage

React Native SVG

Gráficos simples com SVG

📁 Estrutura do Projeto
DataWorkApp/
│── app.json
│── package.json
│── App.js
│
├── components/
│   ├── Storage.js
│   ├── TaskItem.js
│
├── screens/
│   ├── WelcomeScreen.js
│   ├── AddTaskScreen.js
│   ├── DashboardScreen.js
│   ├── HistoryScreen.js
│   ├── ActionsScreen.js
│

🛠 Como rodar o projeto
1. Clone o repositório
git clone https://github.com/Julio-Antunes/DataWorkApp.git

2. Instale as dependências
npm install

3. Execute
npx expo start


Você pode rodar em:

📱 Emulador Android
🍎 Emulador iOS (somente Mac)
🌐 No navegador (Expo Web)

📌 Funcionalidades Futuras (Backlog)

Gráficos mais avançados (semana/mês/ano)

Sistema de XP e níveis

Metas diárias

Notificações

Tema claro/escuro

Backup na nuvem

Widgets

👤 Autor

Júlio Antunes de Lima
Estudante de Engenharia da Computação — FIAP
🧠 Projeto focado em produtividade, análise e UX.

📜 Licença

Este projeto é livre para uso acadêmico.

Se quiser, eu posso:

✨ criar versionamento com badges
✨ adicionar screenshots
✨ deixar o README estilo profissional do GitHub
✨ incluir GIF mostrando o app funcionando

Quer que eu melhore ainda mais?
