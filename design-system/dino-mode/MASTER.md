# DINO MODE — Design System

## Origem e decisão
Referência: [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), SKILL.md, quick-reference, pro-rules e tabelas `products.csv`, `landing.csv`, `ui-reasoning.csv` e `stacks/react.csv` consultadas pelo conector GitHub. Correspondência verificada: Fitness/Gym App (35), Feature-Rich + Data, Vibrant & Block-based + Dark Mode (OLED); App Store Style Landing (15), com mockup, apresentação, recursos e CTAs. A paleta recomendada genérica da skill foi substituída pela paleta identificada no APK. O CLI obrigatório não pôde ser executado: ambiente sem acesso ao GitHub por shell. Este MASTER é uma síntese manual, não saída do CLI.

- Produto: landing page de teste Android com showcase interativo; português brasileiro.
- Padrão: hero com avatar original, demonstração com moldura de dispositivo, grid bento, instalação, FAQ, feedback, CTA.
- Modo: escuro, conforme `assets/app.config`; não oferecer tema claro como se fosse recurso do APK.
- Tokens: `src/styles/tokens.css`. Fundo #090B0D confirmado na configuração, verde #A7FF22 e #C2FC41, superfícies #101316 e #191D20, texto #F6F7F9 e #AEB7BE, borda #474D54, sucesso #54FAC6, erro #FF9085. As associações funcionais dos hexadecimais extraídos do bytecode são escolhas web inferidas.
- Tipografia: fontes de sistema, base 16px; títulos pesados, hierarquia fluida. Barlow Condensed ExtraBold e Roboto Medium existem no APK, mas seu uso exato por tela não foi confirmado. Não foram redistribuídas fontes.
- Espaçamento: ritmo 4/8; raio 8/16/24/32px; sombra única; largura máxima 1200px; foco 3px.
- Ícones: SVG de traço 1,8px consistente, 22/26px; marca original raster extraída.
- Ações: alvo de 48px no site, botões com nomes acessíveis, tabs com teclado, dialog nativo, navegação mobile por disclosure, feedback local.
- Movimento: entrada discreta por opacidade/transform; não há carrossel automático; reduced-motion remove movimento.
- Evitar: ratings fictícios, alegações de disponibilidade de serviços, gradientes no texto, emojis estruturais, efeitos contínuos sem controle, controles decorativos sem ação.
