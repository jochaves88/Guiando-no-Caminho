# Os 10 Mandamentos — Flashcards Infantis

Landing page de vendas em React + Vite + TypeScript + Tailwind CSS para o kit digital **"Os 10 Mandamentos — Flashcards Infantis"**, focado em pais, educadores e professores de ministério infantil.

## Onde colocar as imagens

Coloque as imagens dos flashcards dentro da pasta:

```text
public/images/
├── capa.jpg
├── 1.jpg
├── 2.jpg
├── ...
└── 10.jpg
```

Enquanto os arquivos `.jpg` ainda não estiverem presentes em `public/images/`, a página exibe automaticamente cartões ilustrados de fallback mantendo o layout íntegro.

## Como editar preço, textos e link da Kiwify

Toda a configuração comercial fica centralizada em:

- `src/config/offer.ts`

Edite `checkoutUrl`, `priceLabel`, `originalPriceLabel`, `includedItems` e demais textos diretamente nesse arquivo.

## Desenvolvimento local

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
```
