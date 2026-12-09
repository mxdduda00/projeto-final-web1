# 🎬 Documento de Requisitos Iniciais (DRI) — Cine IFCE

**Trabalho Final de Desenvolvimento Web I**  
Instituto Federal de Educação, Ciência e Tecnologia do Ceará (IFCE) — Campus Maranguape  
**Professor:** Thomaz Maia | **Data:** 04/12/2026

---

## 📌 1. Identificação do projeto

| **Informação** | **Descrição** |
| -------------- | ------------- |
| Aplicação | Cine IFCE — Sistema Web de Seleção e Reserva de Lugares |
| Contexto | Sessão de cinema no auditório do IFCE — Campus Maranguape |
| Disciplina | Desenvolvimento Web I |
| Professor | Thomaz Maia |
| Data de criação | 04/12/2026 |
| Última atualização | 04/12/2026 |

## 👥 2. Integrantes e responsabilidades

| **Integrante** | **GitHub** | **Responsabilidade principal** |
| -------------- | ---------- | ------------------------------ |
| Maria Eduarda de Lima Borba | [@mxdduda00](https://github.com/mxdduda00) | Estrutura HTML |
| Maria Isadora Ribeiro de Lima Costa | [@isadoraxqm](https://github.com/isadoraxqm) | Interface CSS |
| Maria Yasmim Teixeira Domingos | [@yasmimdomingos-png](https://github.com/yasmimdomingos-png) | Funcionalidades JavaScript |
| Bruna Witney do Nascimento Tomaz | [@witneytomaz07](https://github.com/witneytomaz07) | Wireframes |

## 🎬 3. Descrição da aplicação

O **Cine IFCE** é uma aplicação web que simula a seleção e a reserva de assentos para uma sessão de cinema realizada no auditório do IFCE — Campus Maranguape.

O público-alvo são estudantes e servidores do campus interessados em participar da sessão. A aplicação funciona inteiramente no navegador, como uma simulação, sem oferecer reservas reais, pagamentos, autenticação, banco de dados ou armazenamento permanente.

Por meio da interface, o usuário poderá:

- Visualizar o mapa da sala e a disposição dos assentos;
- Identificar os lugares disponíveis, selecionados e ocupados;
- Selecionar e desmarcar assentos disponíveis;
- Respeitar o limite máximo de lugares por reserva;
- Acompanhar a quantidade e a identificação dos assentos escolhidos;
- Visualizar o valor total da seleção;
- Receber mensagens de status referentes às suas ações.

## ⚙️ 4. Requisitos funcionais

Os requisitos funcionais descrevem as operações e funcionalidades que a aplicação deverá oferecer ao usuário.

| **ID** | **Descrição** | **Classificação** |
| ------ | ------------- | ----------------- |
| RF01 | Apresentar um mapa de lugares identificados individualmente. | Obrigatório |
| RF02 | Permitir selecionar e desmarcar lugares disponíveis por meio de cliques. | Obrigatório |
| RF03 | Impedir a seleção de lugares previamente ocupados. | Obrigatório |
| RF04 | Exibir o resumo da seleção, contendo a lista dos assentos escolhidos e a quantidade, com atualização a cada clique. | Adicional (JavaScript) |
| RF05 | Limitar a seleção a, no máximo, 5 lugares por reserva. Ao tentar selecionar um sexto lugar, a aplicação deverá bloquear a ação e exibir uma mensagem de aviso. | Adicional (JavaScript) |
| RF06 | Exibir o valor total da seleção, calculado de acordo com o preço de cada tipo de lugar, sendo as fileiras de trás mais caras. O valor deverá ser atualizado a cada seleção ou desmarcação. | Adicional (JavaScript) |
| RF07 | Apresentar uma legenda dos estados dos lugares (disponível, selecionado e ocupado), diferenciados por cores. | Adicional (HTML/CSS) |

**Distribuição dos requisitos:** dos quatro requisitos classificados como adicionais, três (RF04, RF05 e RF06) envolvem implementação em JavaScript.

## 💻 5. Requisitos técnicos

Os requisitos técnicos estabelecem as tecnologias e os recursos que deverão ser utilizados durante o desenvolvimento da aplicação.

| **ID** | **Tecnologia** | **Requisito** |
| ------ | -------------- | ------------- |
| RT01 | HTML | Utilizar tags semânticas para estruturar e organizar o conteúdo da página. |
| RT02 | CSS | Utilizar Flexbox na construção e organização do mapa de lugares. |
| RT03 | JavaScript | Implementar toda a lógica de funcionamento e interatividade da aplicação. |

A aplicação será desenvolvida utilizando exclusivamente **HTML, CSS e JavaScript puros**, com os códigos organizados em arquivos separados, sem utilização de frameworks ou bibliotecas externas.

## 📐 6. Decisões iniciais da equipe

Durante o planejamento inicial, foram estabelecidas as seguintes definições para orientar a construção da aplicação:

| **Questão** | **Decisão estabelecida** |
| ----------- | ------------------------ |
| Quantos lugares haverá no mapa? | 104 lugares, distribuídos em 8 fileiras com 13 lugares cada. |
| Como serão identificados? | Por meio da letra da fileira seguida pelo número do assento (A1, A2, ..., A13, B1, ...). |
| Como serão organizados? | Em 8 fileiras horizontais, identificadas de A a H, com 13 colunas, utilizando Flexbox. |
| Como o usuário identificará os estados dos lugares? | Por meio de cores: azul para disponíveis, cinza para ocupados e roxo para selecionados, acompanhadas de uma legenda explicativa. |
| Quais informações serão apresentadas na página? | Nome e dados da sessão, mapa de lugares, legenda dos estados, resumo da seleção, valor total e mensagens de status. |
| Como será definido o preço dos lugares? | Por tipo de lugar, com valores mais elevados para as fileiras de trás. Os preços exatos serão definidos posteriormente pela equipe. |
| Como serão definidos os lugares ocupados? | Alguns assentos serão previamente definidos como ocupados no carregamento da página, permitindo verificar o funcionamento do RF03. |

## 📅 7. Histórico de alterações

| **Data** | **Alteração realizada** | **Motivo** |
| -------- | ----------------------- | ---------- |
| 03/12/2026 | Criação do README.md. | Primeira entrega prevista no cronograma do projeto. |
| 04/12/2026 | Criação da versão inicial do DRI. | Segunda entrega prevista no cronograma do projeto. |
| 07/12/2026 | Criação do Wireframe inicial | Terceira entrega prevista no cronograma do projeto. |
| 08/12/2026 | Início do HTML e do CSS | Quarta entrega prevista no cronograma do projeto. |

---

**Cine IFCE — Documento de Requisitos Iniciais elaborado por estudantes do IFCE Campus Maranguape como parte da disciplina de Desenvolvimento Web I.**
