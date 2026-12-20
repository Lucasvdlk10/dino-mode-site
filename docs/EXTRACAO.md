# Extração estática do APK

Arquivo original: `DINO_MODE_1_0_4.apk` (94.563.355 bytes; 94,6 MB decimais). SHA-256: `da2d765e3d6beb355f10a9b904232f1bf2a6fc4482ba4f99a6d8e8332415d80e`.

Método: leitura ZIP dos 1.308 membros, parsing do XML binário do AndroidManifest.xml e de `assets/app.config`; leitura da tabela de strings Hermes v96 em `assets/index.android.bundle` (26.595 entradas declaradas); inspeção visual das imagens; leitura de metadados de fontes. Não foi executado o aplicativo, não houve decompilação integral de funções nem inspeção de dados de usuários.

| Dado | Evidência |
|---|---|
| DINO MODE, 1.0.4, build 13 | app.config e manifesto |
| Pacote instalável `com.dinomode.fitness.beta` | Manifesto binário; app.config diverge e declara `com.dinomode.fitness` |
| Android 7.0+ (API 24), alvo API 36 | uses-sdk |
| Interface escura, retrato | app.config |
| Fundo #090B0D | splash e status bar em app.config |
| Cores | strings isoladas #A7FF22, #C2FC41, #101316, #191D20, #474D54, #F6F7F9, #AEB7BE, #54FAC6, #FF9085, #82DAFF, #FF89C5, #FFCE63 |
| Fontes | `res/C3.ttf` Barlow Condensed ExtraBold; `res/RV.ttf` Roboto Medium; demais fontes identificadas como fontes de ícones |
| Bibliotecas | Expo SDK 54, React Native, Hermes, expo-video, notificações, secure store, plugin de widget |
| Mídia | 60 recursos MP4, 66 JPG e imagens de avatar/ícone; associação completa entre clipes e exercícios não foi confirmada |
| Fluxos | strings: “Treino do dia”, “Minhas fichas”, “Trocar exercício”, “Toque no exercício para abrir o vídeo ou o guia por fotos”, “Nutrição”, “Água hoje”, “Proteínas”, “Carboidratos”, “Gorduras”, “Evolução”, “Histórico de treinos”, “Meu avatar”, “Loja do Dino”, “Missões e medalhas”, “Adicionar widget” |
| Recompensas | string “100 XP e 10 DinoCoins por dia de treino concluído. As pausas programadas preservam a sequência.” |

Permissões relevantes declaradas: INTERNET, ACCESS_NETWORK_STATE, VIBRATE, RECEIVE_BOOT_COMPLETED, POST_NOTIFICATIONS, WAKE_LOCK, USE_BIOMETRIC, USE_FINGERPRINT, serviço de mensagens, instalação/referrer e permissões de badges de launchers. A configuração bloqueia microfone, sobreposição e armazenamento externo legado; estas permissões não aparecem no manifesto. Backup Android desabilitado. Permissões declaradas não comprovam uso em runtime.

## Recursos web extraídos

| Arquivo do site | Origem |
|---|---|
| brand.webp | res/42.png (576×576), ícone de cabeça de Dino/raio em fundo verde |
| dino.webp | res/0J.png (254×245), avatar verde |
| dino-training.webp | res/DM.png (254×257), avatar com halter |
| dino-pink.webp | res/1q.png (254×251), avatar rosa com troféu |
| exercise.webp | res/C0.jpg (768×432), guia visual de exercício |

Imagens convertidas para WebP mantendo proporções; não são capturas de telas. APK copiado sem alteração.
