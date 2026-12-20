# DINO MODE — site de apresentação e testes Android

Site em React 18 + TypeScript estrito + Vite, em português, com download do APK beta original 1.0.4, demonstração interativa e feedback local. Não substitui o aplicativo Android.

## Início rápido (sem instalar dependências)

Extraia o ZIP. Com Node.js 20.19+ instalado, abra o terminal na pasta `dino-mode-site`:

```bash
node scripts/serve.mjs
```

Abra **http://localhost:4173** no navegador. A pasta `preview/` contém uma prévia estática compilada dos mesmos componentes React/TS. O servidor serve `preview/` e `public/`, sem duplicar o APK. Use Ctrl+C para encerrar. Não abra o HTML diretamente por `file://`, pois os módulos ES precisam de HTTP. Esta prévia não é o build Vite oficial.

## Desenvolvimento, produção e testes

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run test:unit
npm run build
npm run preview
npx playwright install chromium
npm test
```

`npm run dev`: http://localhost:5173. `npm run build`: produz `dist/`, incluindo assets e APK. Publique **todo** o diretório `dist/` em hospedagem estática que aceite arquivos com 94,6 MB e configure o MIME `application/vnd.android.package-archive` para `.apk`. O site funciona sem backend; links são relativos para permitir subdiretórios. `npm run build:static` recompila a prévia offline após instalar TypeScript; `npm run start:static` abre a prévia. Pare qualquer servidor em 4173 antes de `npm test`; o teste inicia Vite nessa porta. As dependências estão fixadas no package.json; não foi possível gerar lockfile com o npm neste ambiente.

## Plano de extração e skill

1. Ler o ZIP Android, app.config, manifesto AXML, strings Hermes e recursos gráficos. Documentar evidências, versões, permissões, fontes e divergências.
2. Consultar [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) pelo GitHub: SKILL.md, quick-reference, pro-rules e CSV de produto, landing, raciocínio e React. A correspondência verificada é Fitness/Gym App e App Store Style Landing. Usar o padrão Feature-Rich Showcase, dark OLED, grid bento, tipografia forte, navegação acessível, ícones SVG, tokens, animações reduzíveis. Ver `design-system/dino-mode/MASTER.md` e `pages/landing.md`.
3. Criar a interface web com tokens semânticos; gerar demonstração local baseada nas áreas confirmadas. Copiar APK integral; conferir SHA-256.
4. Testar validações, consistência de navegação e integridade; disponibilizar testes de navegador e checklist.

## Premissas e pendências

- O manifesto declara `com.dinomode.fitness.beta`, enquanto o app.config contém `com.dinomode.fitness`. O site usa o pacote instalável do manifesto e indica build beta. Não foi verificada a compatibilidade de assinatura com versões anteriores nem a migração de contas.
- O modo escuro é explícito. Não há comprovação de modo claro, portanto não incluímos seletor de tema. O botão de cor alterna o avatar, não o tema.
- As telas são reconstruções interativas, não screenshots reais. A paleta inclui valores encontrados no binário; apenas o fundo do splash/status bar tem papel confirmado. Demais papéis semânticos, raios, sombras, hierarquia, textos promocionais, layouts e uso das fontes são decisões de design para a web, não medições do app. Fontes identificadas no APK não são redistribuídas; o site utiliza a família de sistema.
- A demonstração não executa o app, não simula autenticação real, não conecta serviços remotos, não calcula dieta, não prescreve carga, não reproduz clipes sem associação confirmada. Água, conclusão de sessão e XP/DinoCoins são exemplos locais em memória. Ações não alteram o aplicativo.
- Feedback: sem endpoint informado. O formulário valida e gera arquivo JSON para compartilhamento manual; não envia nem armazena dados no servidor. Não há afirmação falsa de envio bem-sucedido. O relatório pode conter e-mail se o usuário o preencher.
- O APK é o original recebido; a assinatura e a segurança não foram auditadas. Não foi feito teste em Android real/emulador.
- Skill: arquivos principais e tabelas foram lidos via conector GitHub. O ambiente não teve acesso ao GitHub por shell, portanto não executou `scripts/search.py --design-system`, `--persist` ou `--stack react`; MASTER é síntese manual das correspondências verificadas. Não afirmamos cumprimento integral do fluxo CLI. Para reproduzir quando houver internet: clone a skill e execute `python .claude/skills/ui-ux-pro-max/scripts/search.py "fitness gym app download" --design-system -p "DINO MODE"` e `python .claude/skills/ui-ux-pro-max/scripts/search.py "component state accessibility" --stack react`; compare com os tokens do APK e só então atualize a documentação.
- A instalação npm offline falhou por dependência não cacheada. O build oficial Vite, lint e typecheck estrito completo, Playwright e axe não puderam ser executados aqui. A prévia foi transpilada com TypeScript 5.8.3 usando runtime React 18.2 disponível no JupyterLab local (MIT), sem dependências remotas no navegador. O Chromium do ambiente bloqueou acesso à URL local por política administrativa. Portanto responsividade e WCAG AA são metas de implementação, não certificação; devem ser verificadas no navegador. Ver `docs/VALIDACAO.md`.

## Checklist manual

- [ ] 360, 375, 768, 1280 e 1440px: sem scroll horizontal; testar também paisagem e zoom 200%.
- [ ] Teclado: skip link, menu mobile, ESC/foco, tabs com setas, modal e foco de retorno.
- [ ] Demonstração: adicionar água, concluir/reiniciar treino, saldo e cor do avatar, ampliação.
- [ ] FAQ: alternar respostas; links internos e CTA de download.
- [ ] Feedback: campos inválidos, e-mail opcional, gerar JSON e ler conteúdo. Simular falha do browser se possível.
- [ ] APK: confirmar tamanho/hash, instalação em aparelho confiável, permissões, login, vídeo, widget, dados e atualização.
- [ ] Executar axe, verificar contraste, leitor de tela e `prefers-reduced-motion`.

## Estrutura

A árvore completa está em `docs/ARVORE.txt`; todos os arquivos fonte estão em `src/`, os assets e APK em `public/`, prévia independente em `preview/`. O arquivo `docs/EXTRACAO.md` registra a origem das afirmações e recursos.
