# Grooming Guard

Protótipo de pesquisa para organizar conversas e analisar mensagens com o Sentinela. A pessoa adiciona ou seleciona uma conversa, revisa as mensagens e solicita a análise quando estiver pronta.

## Funcionalidades atuais

- Interface inicial e navegação responsiva com barra lateral.
- Criação de conversas com dois participantes.
- Adição de mensagens e alternância entre os falantes A e B.
- Busca e filtros por origem da conversa.
- Análise de uma conversa por meio da API do Sentinela.
- Painel por conversa com pontuação média, quantidade de mensagens sinalizadas e resultado por mensagem.
- Resultado e horário da análise associados à conversa durante a sessão atual.

## Tecnologias

- Next.js com App Router
- React e TypeScript
- Tailwind CSS
- Lucide React para ícones

## Requisitos

- Node.js instalado
- pnpm
- API do Sentinela disponível para receber as análises

## Como executar

Instale as dependências na pasta do projeto:

```bash
pnpm install
```

Configure a URL da API do Sentinela em `.env.local`, na raiz do projeto:

```env
SENTINELA_API_URL=http://127.0.0.1:8000
```

Ajuste o endereço caso a API esteja rodando em outra URL ou porta. Inicie a API do Sentinela separadamente e, em outro terminal, rode o frontend:

```bash
pnpm dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Análise das mensagens

O botão de análise envia as mensagens da conversa para a rota `/api/analisar-conversa`. Essa rota consulta o Sentinela mensagem por mensagem, calcula a média das probabilidades de risco e devolve a quantidade de mensagens sinalizadas e os resultados individuais.

A API espera que cada resposta do Sentinela contenha `risk_probability` e `risk_detected`.

## Limitações atuais

- As conversas e análises ficam em memória no Provider. Elas permanecem ao navegar entre telas, mas são perdidas ao atualizar ou fechar a página.
- A página `/analises` ainda está em construção.
- A exclusão de conversas ainda não foi implementada.

## Comandos úteis

```bash
pnpm dev
pnpm lint
pnpm build
```

