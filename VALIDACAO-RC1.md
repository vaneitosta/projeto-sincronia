# SINCRONIA — Revisão candidata RC1
AION PROJECT | Emissor: ChatGPT (OpenAI, GPT-6.2 Sol) | Registro: 28/12/2026, 16:28:51 (UTC−03:00, relógio do ambiente convertido para Brasília).
Autor das diretrizes e aprovação final: Vanei Lacerda Tosta. Direção visual de referência: Google Stitch (relatório recebido via Vanei). Integração CSS: ChatGPT.
Base preservada: ecef7491b8588b0f3160bd05cf8b10befa8aa029.

## Alterações
- Véu de contraste sem desfoque, com opacidade mínima de 199/255; valores escolhidos nesta integração, não reprodução exata do protótipo.
- Alvos dos quatro atalhos e ações pós-sorteio com mínimo CSS de 44 × 44 px, proteção contra encolhimento, adaptação à largura, foco visível; fonte dos rótulos de desktop ligeiramente maior.
- Cache-bust do CSS no HTML. Sem mudanças na estrutura funcional, JavaScript, CSP, temas, mensagens, imagens ou dependências.

## Verificações executadas
- Comparação byte a byte do HTML após desfazer apenas cache-bust, JS e documentação histórica: OK. CSS original preservado como prefixo.
- Sintaxe de main.js e cards.js (node --check): OK.
- IDs HTML e referências aria-controls, aria-labelledby, aria-describedby e for: OK.
- 100 mensagens distintas e 15 temas no código: OK.
- 45 imagens tiny/small/large recuperadas e comparadas com SHA Git dos blobs: 45/45.
- Contraste teórico mínimo de texto temático sobre véu cobrindo fundo preto: 4,92:1; botão principal com texto branco: 4,98:1. Não equivale a auditoria WCAG de todas as telas.
- Verificação lexical dos delimitadores CSS adicionados, mínimos de toque e ausência de dependências externas novas: OK; git diff --check com cr-at-eol: OK.
- Resultados históricos: 26 verificações funcionais informadas por Vanei na versão publicada original; não são testes da RC1.
- Teste dinâmico Playwright tentado: Chromium ausente no ambiente. Nenhum resultado renderizado ou de regressão dinâmica declarado.

## Homologação e reversão
Antes de mesclar na main: testar visual desktop/mobile (320/390/1366 px e texto ampliado), fluxo das mensagens, temas, painel, som, voz, copiar, compartilhar e cartões; verificar ausência de sobreposição e legibilidade. Confirmar com Vanei. A política CSP atual bloqueia workers e não há manifesto/service worker no inventário; offline permanente não está garantido (o navegador pode manter cache temporário). Não há alteração desse comportamento nesta revisão.
A main permanece intocada. Para descartar, basta não mesclar a branch candidata. Se houver futura mesclagem, reverter os commits desta revisão pelo Git.
## Reaproveitamento transversal
Avaliar alvos mínimos, foco visível e contraste teórico nos outros projetos compatíveis após aprovação; não reativá-los automaticamente. Sem custo adicional.
