# JVX — Metodologia ART-FIRST (substitui CODE-FIRST)
Status: produção de cenas e render **suspensos**. Aguardando personagens e cenários aprovados (desenvolvidos externamente). Nenhum vídeo completo foi renderizado.
Revisão v2 (checkpoint): abordagem **HÍBRIDA e mínima** — este é um Reel específico de ~62 s, não um rig universal.

## 1. Diagnóstico técnico
**Feito e preservado:** 5 ativos verificados por SHA-256 (3 MP3, logo A-003, referência); branch `feat/jvx-family-wifi-2d`; Remotion 4.0.549 funcional com Chromium local (`--browser-executable=/opt/pw-browsers/chromium_headless_shell`); `scripts/jvx/analyze_audio.py` e `build_timeline.py` → `src/jvx/data/timeline.json` (1489 quadros / 62,04 s a 24 fps, narradora a partir do quadro 107, filho do 1420, cauda de 0,75 s para reação do pai); utilitários de animação determinísticos; Poppins (OFL) via `@fontsource/poppins`.
**Reprovado artisticamente:** rigs SVG por código (`src/jvx/prototype-rejected/`) e a ficha `JVXCharSheet`. Causa raiz: construção por primitivas geométricas, sem desenho. Não serão evoluídos nem usados em cena.
**Não feito (por decisão da direção):** cenários, cenas, SFX/música, render, SRT final.

## 2. Reaproveitamento
- Reaproveitável: `anim.ts` (keyframes/easings/piscadas), `timeline.json` e scripts de áudio, lógica de visemas por envelope (`mouthOpen/mouthWide` → será mapeada para o conjunto de bocas desenhadas), câmera/stage planejados (casa em corte 1080×1920: quarto 0–930, laje/roteador 930–990, sala 990–1920), cronograma de eventos, `palette.ts` (apoio), `LayeredCharacter.tsx` (esqueleto de camadas).
- Descartável: `prototype-rejected/*` (desenho), `dev/Sheets.tsx` (apenas teste).

## 3. Abordagem híbrida (v2)
Ilustrações **master** aprovadas + **poses-chave** específicas do storyboard + **substituição de desenhos** (boca, olhos, mãos, expressão) + **animações localizadas** (só onde a cena exige: braço que aponta, cabeça, sobrancelha, pálpebra) + câmera 2D + movimentos secundários. Sincronização labial **somente** em PAI (S01) e FILHO (S08); narradora em off, sem avatar. Prioridade: atuação e qualidade de desenho, não complexidade de rig. **Não** há exigência de 3 vistas, 72 bocas ou dezenas de mãos. Nenhum personagem novo será gerado por código.

## 4. Contrato de ativos (v2) — `src/jvx/art/schema.ts`
- Arquivos **PNG com alpha**, **qualquer dimensão**, desde que haja resolução suficiente para o uso (referência: personagem em close ≥ ~1,5× o tamanho final na tela; plano médio ≥ 1×; 1080×1920 de saída).
- Cada **pose** é um PNG completo e declara `size`, `anchor` (ponto de registro: pés/quadril/centro da cabeça) e `facing`. Cada **camada opcional** declara `size`, `offset` (canto sup. esq. na pose-mãe, em px da pose) e `z`. **Registro consistente** = os offsets apontam onde a camada encaixa na pose.
- `pivot` **somente** nas partes articuladas (ex.: braço que aponta). Sem pivô = sem rotação.
- Substituições (`variants`): bocas, olhos, sobrancelhas, mãos; e `expressions` = cabeça inteira substituível por nome.
- Pastas: `assets/jvx/art/<pai|filho|cenario|props>/manifest.json` + subpastas livres; binários **locais** (ignorados no Git). Exemplo: `assets/jvx/art/_exemplo/manifest.example.json`. Validar: `node scripts/jvx/check-art.mjs` (existência, PNG/alpha, tamanho declarado; avisa se faltar o conjunto mínimo de bocas em poses que falam).
- Bocas mínimas só em poses que falam: `rest, A, E, O, MBP, sorriso` (6). Ampliar apenas se a atuação pedir.

## 5. Lista mínima de ilustrações, por cena
Cena → o que precisa existir (poses/expressões; * = fala/boca):
- **S01 (0–4,4 s) bronca no quarto:** PAI pose "entrando/apontando" 3/4* (+ braço que aponta articulável; bocas 6; sobrancelha brava/neutra; olhos). FILHO sentado ao PC jogando (3/4 ou de costas), com braços/cabeça separáveis p/ digitar e virar o olhar de canto. Cenário QUARTO (fundo, mesa+monitor, cadeira, porta).
- **S02 (4,5–9,1 s) "Calma aí / Será que o culpado…":** FILHO close de cabeça com sobrancelha levantada/olhar de canto (expressão `debochado`); PAI close irritado→confuso (expressões `irritado`, `confuso`). Reaproveita S01.
- **S03 (9,4–18,2 s) "De um lado… Do outro…":** casa em corte (quarto em cima, sala embaixo; pode ser composição dos dois cenários). PAI caminhando de saída (pose de caminhada ou 2–3 poses + deslocamento) e **sentado no sofá com controle remoto** (pose). FILHO jogando (S01). Relógios e plaquetas "3 h"/"1 h · 4K" e TV com imagem fictícia (props).
- **S04 (18,5–28,6 s) revelação:** props **caixa de dados (1 GB)** em 1 desenho (instanciada em pilha) + moldura tracejada; PAI sentado com expressão `surpreso` e olhar ao controle (troca de expressão + mãos `segurando controle`).
- **S05 (28,9–43,5 s) como funciona:** roteador, PC, TV, pacotinhos/quadros de vídeo (props simples; podem ser vetoriais simples **sem personagens**, sujeitos à sua aprovação do traço). Personagens só como na casa em corte (poses já existentes).
- **S06 (43,7–55,4 s) latência + JVX:** conteúdo da tela do jogo (herói simples) e roteador com a **logo A-003 real**; poses já existentes.
- **S07 (55,6–58,6 s) pergunta:** sala em dois-planos: PAI sentado no sofá (pose S03) com expressão `pensativo`/olhar à câmera; FILHO em pé ou sentado ao lado com joystick (1 pose, expressão `debochado`).
- **S08 (59,2–62,0 s) "Tá vendo, pai?!":** FILHO close **frontal** de vitória* (cabeça; bocas 6; sorriso largo; óculos com brilho). PAI close/pose sentado com expressão `deadpan` olhando o controle (olhos baixos + piscada).
**Total aproximado:** PAI 4 poses + ~5 expressões + 6 bocas + 1 braço articulável; FILHO 3–4 poses + ~4 expressões + 6 bocas; 2 cenários (quarto, sala) em camadas; ~6 props. Ordem de prioridade: 1) PAI bronca + FILHO jogando + QUARTO (valida o gancho), 2) FILHO frontal vitória + PAI sentado/deadpan + SALA.

## 6. Estratégia de rig
Pose master fixa + overlays: troca de bocas por viseme com histerese e antecipação de 1 quadro (de `timeline.json`); olhos/sobrancelhas por variante; mãos trocadas em quadros-chave; braço/cabeça com pivô apenas onde declarado; respiração, balanço e piscadas determinísticas (`anim.ts`); câmera 2D sobre palco único. Sem `Math.random`/`Date.now`.

## 7. Áudio e transcrição
- Os 3 MP3 originais ficam **intactos** (local, SHA-256 no manifesto). `timeline.json` continua **PRELIMINAR** (`transcriptStatus: HIPOTESE`) até a transcrição literal ser confirmada.
- Procedimento Scribe (nada é enviado por mim): o usuário gera o JSON no ElevenLabs Scribe (com timestamps de palavra), salva localmente e roda `python3 -I scripts/jvx/import_scribe.py --pai pai.json --narradora nar.json --filho filho.json` (revisão, sem alterar a timeline) e depois com `--apply`. Envio dos áudios a qualquer serviço externo só com autorização específica.
- Aprovados como ponto de partida, sujeitos ao timing cômico: pausa ≈0,40 s antes do "Tá vendo, pai?!" e cauda ≈0,75 s para a reação do pai.

## 8. Pendências técnicas reais
1. Transcrição literal e timing de palavras não validados (sem ASR local; escuta humana pendente). Visemas por envelope são aproximação.
2. Personagens/cenários externos ainda não recebidos; escala/registro serão validados com `check-art.mjs` e um piloto de 3–5 s.
3. Licença comercial das vozes, licença Remotion para a agência e direitos da arte nova a confirmar.
4. Música e SFX originais ainda não produzidos; mixagem/loudness não medidos.
5. Dados: comparação ilustrativa (<1 GB/3 h vs até 7 GB/h); sem teste real JVX; GB ≠ Mbps ≠ latência.
