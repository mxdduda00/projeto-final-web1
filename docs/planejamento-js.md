# Planejamento JavaScript — Cine IFCE

**Responsável:** Maria Yasmim Teixeira Domingos  
**Data de criação:** 09/12/2026  
**Última atualização:** 12/12/2026  
**Versão:** 1.2

## Tabela de funcionalidades

| RF | Ação do usuário | Elementos HTML | Lógica pretendida | Recursos JS previstos | Responsável |
|---|---|---|---|---|---|
| RF02 | Clicar em um assento disponível ou selecionado | Assentos | Alternar entre os estados disponível e selecionado, alterando a cor do assento. | onclick, funções, getElementById(), getAttribute(), setAttribute(), condicionais e style. | Yasmim |
| RF03 | Clicar em um assento ocupado | Assentos | Verificar o estado do assento e impedir sua seleção. | getAttribute() e condicionais. | Yasmim |
| RF04 | Selecionar ou desmarcar um assento | Assentos e resumo da seleção | Percorrer os assentos e exibir a quantidade e a identificação dos selecionados. | getElementsByClassName(), getAttribute(), variáveis, for, condicionais e textContent. | Yasmim |
| RF05 | Tentar selecionar mais de cinco assentos | Assentos e mensagem de aviso | Verificar a quantidade selecionada, impedir a seleção do sexto assento e exibir um aviso. | Variáveis, condicionais e textContent. | Yasmim |
| RF06 | Alterar assentos, ingressos ou alimentos | Resumo e valor total | Calcular os valores dos ingressos e alimentos, somando os subtotais. | Variáveis, operadores aritméticos, funções, for e textContent. | Yasmim |
| RF08 | Escolher ingresso inteiro ou meia-entrada | Controles dos ingressos | Identificar o tipo de ingresso e a fileira do assento para calcular o preço correspondente. | getElementById(), getAttribute(), setAttribute(), onclick e condicionais. | Yasmim |
| RF09 | Adicionar ou retirar alimentos | Controles da lanchonete | Aumentar ou diminuir a quantidade dos produtos e atualizar os valores. | Variáveis, funções, onclick, operadores aritméticos e textContent. | Yasmim |
| RF10 | Adicionar alimentos ou desmarcar assentos | Controles da lanchonete, assentos e mensagens | Impedir quantidades superiores ao número de pessoas da reserva, separadamente para pipocas e refrigerantes. | Variáveis, condicionais, operadores aritméticos e textContent. | Yasmim |
| RF11 | Clicar em limpar seleção | Botão de limpeza, assentos e resumo | Desmarcar os assentos selecionados, zerar as quantidades de alimentos e atualizar o valor total. | for, funções, variáveis, setAttribute(), style e textContent. | Yasmim |
| RF12 | Clicar em confirmar reserva | Botão de confirmação e mensagens | Verificar se existe pelo menos um assento selecionado e apresentar uma confirmação simulada. | Funções, onclick, condicionais e textContent. | Yasmim |

## Regras de cálculo

- Ingresso inteiro: R$ 25,00.
- Meia-entrada: R$ 12,50.
- Acréscimo de R$ 5,00 para os ingressos das fileiras E a H.
- Pipoca pequena: R$ 10,00.
- Pipoca média: R$ 12,99.
- Pipoca grande: R$ 15,00.
- Refrigerante pitchula: R$ 6,00.
- Refrigerante latinha: R$ 8,00.
- O valor total corresponde à soma dos ingressos e dos alimentos selecionados.
- O limite total de pipocas e o limite total de refrigerantes correspondem, separadamente, à quantidade de assentos selecionados.
- A seleção de alimentos é opcional.

## Histórico de revisões

| Data | Requisito | Mudança | Motivo |
|---|---|---|---|
| 09/12/2026 | RF02 a RF06 | Criação do planejamento inicial. | Primeira entrega do planejamento JavaScript. |
| 10/12/2026 | RF02 a RF06 | Complementação da tabela com requisitos, elementos HTML, recursos JS e responsáveis. | Adequação ao modelo solicitado pelo professor. |
| 12/12/2026 | RF06 e RF08 a RF12 | Atualização das regras de preços e planejamento das novas funcionalidades. | Inclusão dos tipos de ingresso, lanchonete, limpeza e confirmação da reserva. |
