# VIVA FLONA IPANEMA — Projeto 02

Segunda versão da landing page de captação de patrocínio do programa **VIVA FLONA IPANEMA**.

O conteúdo e os dados são os mesmos do Projeto 01 (`C:\Projetos\Flona\viva-flona-patrocinio`), extraídos do PDF oficial. O formato segue o sistema visual do site de referência [quattroprojetos.com.br/viva-flona-ipanema](https://quattroprojetos.com.br/viva-flona-ipanema/), cujo código está em `C:\Projetos\Flona\viva-flona3`.

## Visual (do site de referência)

- **Fontes:** Manrope Variable nos títulos, em pesos 200–300 e caixa alta espaçada nos rótulos; Inter Variable nos textos.
- **Cores:** grafite `#202722`, verde `#18352b`, verde-2 `#385447`, areia `#ede5d7`, marfim `#f7f3ea`, terracota `#b66b42` e bronze `#ae8860`.
  - Para atingir o contraste WCAG AA, onde há texto sobre a terracota (ou texto em terracota) são usadas variações do mesmo tom: `#a35a33` no fundo de botões, `#d08a60` em texto sobre fundo escuro e `#8c4a28` em texto sobre fundo claro.
- **Animações:** GSAP + ScrollTrigger, no mesmo padrão da referência:
  - cenas fixas (*sticky*) controladas pela rolagem (*scrub*);
  - revelações por máscara (*clip-path*) e transição de cor de fundo;
  - palavras gigantes em contorno se deslocando;
  - linhas de título que sobem no convite final;
  - linha de progresso nos eixos e nas instituições;
  - entradas palavra por palavra nos títulos (componente `src/components/Words.jsx`, sem plugin; leitores de tela recebem o texto inteiro);
  - revelações laterais nas fotos dos três espaços, no mapa e no convite final;
  - três espaços em narrativa guiada pelo scroll no desktop (abas sincronizadas e clicáveis); no celular e com movimento reduzido, empilhados;
  - indicador lateral com os 7 capítulos: clicável, capítulo atual em terracota, número e nome ao passar o mouse (oculto no celular).
  - Tudo respeita `prefers-reduced-motion`: sem deslocamentos, só opacidade.

### Sincronização com o scroll (`src/lib.js`)

- A restauração nativa de posição do navegador é preservada (não há `scrollRestoration = 'manual'`).
- O primeiro render é síncrono (`flushSync` em `src/main.jsx`), para que a página já tenha a altura final quando o navegador restaura a posição.
- Ao recarregar ou voltar, nenhum `ScrollTrigger.refresh()` roda antes da restauração. Depois dela, um refresh único mede tudo e as timelines assumem direto o progresso da posição atual, sem "correr atrás" do scroll.
- A abertura e o cabeçalho entram quando a foto principal está decodificada, sem atrasos fixos.
- `will-change` é aplicado só enquanto cada cena está ativa, e as imagens de cada cena são decodificadas antes de ela chegar à tela.

## Capítulos

1. **Abertura:** Real Fábrica de Ferro, com "Três edifícios históricos ganham vida."; a rolagem leva direto ao patrimônio.
2. **Um patrimônio brasileiro:** Real Fábrica (salão), território e mapa.
3. **O programa:** "Preservar" e os três eixos.
4. **Três projetos para patrocinar:** abas com PRONAC, investimento total previsto e "Tenho interesse neste projeto".
5. **O impacto do patrocínio:** os seis impactos.
6. **Estrutura institucional:** ICMBio → Instituto Cultural Quattro → Lei Rouanet.
7. **Seja uma empresa patrocinadora:** escolha do projeto, mensagem do WhatsApp, e-mail e contatos.

## Instalação e execução

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:5173
npm run build      # build de produção em dist/
npm run preview    # serve o build em http://localhost:4174
```

## Atualizar conteúdo

Projetos, valores, PRONACs, contato (WhatsApp +55 11 91313-6125) e a mensagem pré-preenchida ficam em `src/data/content.js`. Os textos de cada capítulo ficam em `src/sections/`.

## Imagens

- `public/images/`: fotos e logotipos extraídos do PDF oficial (veja `scripts/process-images.mjs` e `source/`).
- `public/images/casa-da-guarda/`: fotografias reais (salão e conjunto de edifícios), copiadas do projeto de referência.

## Validação visual

Com o `npm run preview` rodando:

```bash
npx playwright install chromium   # apenas na primeira vez
node scripts/screenshots.mjs http://localhost:4174/ screenshots
```

Como as cenas são fixas e controladas pela rolagem, o script fotografa cada capítulo no ponto em que ele está assentado, nas resoluções 1920×1080, 1440×900, 768×1024 e 390×844. Ele também testa o fluxo "Tenho interesse" → WhatsApp.

## Publicação

O build usa caminhos relativos (`base: "./"`), então funciona no GitHub Pages ou em qualquer hospedagem estática. O passo a passo com GitHub Actions é o mesmo do README do Projeto 01. Depois de definir o domínio final, troque `og:image` por uma URL absoluta.
