# Pipeline técnico de produção e QA | versão 1.0
## Arquitetura recomendada
Windows 11, trabalho local, Node/npm/FFmpeg/FFprobe/Python, Blender 5.2 LTS (ou estável já disponível). Projeto isolado para não interferir no AC-EP01 já presente na raiz do repositório HD.
Render 3D em Blender, cenas complexas preferencialmente em passes de vídeo/imagem com transparência e alpha pré-multiplicado correto. Montagem tipográfica/audio no Remotion; evitar renderizar 3D complexo inteiro em navegador a cada frame se performance degradar. Ajustar de acordo com GPU.
Se Blender não estiver instalado, registrar, instalar somente versão gratuita oficial com consentimento implícito para ferramentas gratuitas locais, sem sobrescrever instalaçōes funcionais. Não assumir modelos/downloads disponíveis até verificar.

## Fases operacionais
F0 Preflight: status branch, workspace, inventário software/hardware e hashes. Não mexer em root.
F1 Pesquisa direcionada: verificar licenças de modelos; localizar órgãos corretos e assets PBR; anotar anatomia. Criar manifesto de direitos.
F2 Quebrar narração V03 em marcadores temporais por análise real do áudio; no caso de voz ausente, usar temp timing 223 palavras + pausas e marcar SCRATCH.
F3 Criar previz integral com 7 atos coerentes; movimento 3D suficiente para ver causa/efeito e as duas recompensas do loop. Render PREVIEW do vídeo inteiro já nesta fase.
F4 Produzir 3 hero-frames em 540x960 / 1080x1920 para testar materiais: (i) balança e portal, (ii) corpo cutaway com músculo/adiposo, (iii) vesícula e fígado. Corrigir defeitos de luz, encaixes, textura e posição antes de render longo.
F5 Cenas finais em Blender: câmera/spline, organ cutaway sem atravessar parede incorretamente, keyframes de câmera, materiais PBR, instâncias estáveis; segurar 1-2 beats mais longos nas descobertas para compreensão.
F6 Sound Design detalhado com eventos ligados a movimentos/materialidade/proximidade, stems e música licenciada.
F7 Composição Remotion, legendas dinâmicas CONTIDAS, assinatura Mateus/logo originais, encoding full, teste mobile.
F8 QA independente com provas e arquivo de status; entregar completo sem publicação nem merge.

## Render técnico
- 1080x1920 / 30 FPS / square pixels / SDR Rec.709 / export H.264 High / AAC 48 kHz, qualidade alta sem excesso de bitrate.
- Preview 540x960 mantendo legibilidade, sem render full antes de verificar ao menos hero-frames e animatic integral.
- Roteiro de frames: toda frase com data timecode por áudio real; temporalidade emocional intencional.
- Evitar cores fluorescentes e silhuetas cartoon. Distância focal e DOF sutis, anatomia com luz que revela volumes e estruturas e não mascara erros.
- Remotion: instalação em versão única coerente para todas as dependências @remotion, compatibilidades verificadas no npm; legendas podem usar @remotion/captions/ SRT. Seguir docs do release instalado; não colar tutoriais antigos sem conferir.
- Blender: guardar *.blend, arquivos .py de configuração e materiais, GLB/OBJ originais e modificações derivadas isoladas; camada de crédito persistente em assets/attribution.csv.
- Evitar artifícios de IA em anatomy base que não possam ser verificados por humano. Modelo de alta qualidade equivale a boa segmentação/material/lighting, não "hiper-realismo" impreciso.
- Inputs idempotentes e scripts versionados; outputs e licenciados privados fora do Git. Usar caminhos relativos e PowerShell compatível.

## Critérios de aceitação audiovisual
1. FULL narrativa: os 7 atos existem e se conectam sem pular do risco clínico para uma propaganda antes da pergunta final.
2. Nenhuma frase omitida/repetida e CTA exato; locução final distinta de áudio de outras pautas.
3. Dois loops abertos e fechados: "órgão" => vesícula; "fim da dieta" => possível recuperação do peso.
4. Primeiro movimento no início, pelo menos três revelações semânticas de elementos 3D, final sem corte brusco.
5. Orgãos em proporção/localização plausível; fígado vesícula e ductos em cutaway anatomicamente coerente; sem modelos derretidos, vasos cortados ou pedras magicamente aparecendo como inevitabilidade.
6. Sem afirmação de que todos terão cálculos/fadiga/recuperação; sem terror e vergonha corporal.
7. Rosto de Mateus inalterado; logo oficial inalterada e inteira; verde coerente com arquivo, sem inventar HEX.
8. Legendas PT-BR verificadas, 2 linhas no máximo sempre que possível, área segura vertical; sem caixas que cubram órgãos ou CTA.
9. Soundscape por gesto/câmera, mix voz prioritária; sem distorção, picos, explosões sonoras ou jump-cut no fim.
10. Direitos: cada asset com origem, licença e hash; imagem de referência NÃO reaproveitada na montagem.
11. MP4 abre no ffprobe; timestamps e amostra de frames por ato gerados, artefatos inspecionados; comparar render com roteiro.
12. Se ainda houver bloqueadores (voz, direitos, anatômico), status AJUSTAR ou REPROVADO, não APROVADO.

## QA independente (exemplos de testes a IMPLEMENTAR e rodar)
- ffprobe: codecs, fps, dimensões, duração, audio sample rate.
- Blackframe, freeze ou frame repetido por excesso, perda de frames, áudio excede duração; usar FFmpeg filters conforme disponibilidade.
- Integrated loudness/true peak medições (ebur128/loudnorm/astats) e escuta. Não inventar target universal, ajustar conforme formato sem clipping.
- Frame contact sheet por ato, checar mobile crop e logo alpha real.
- OCR não é obrigatório para copy; preferir validar fonte de legendas/transcrição e comparar a partir do texto de origem, com revisão humana.
- Se uma só cena tiver anatomia inconclusiva, sinalizar e resolver por substituição de modelo/visual, nunca alegar parecer médico automático.
- Entregar source/ outputs/qa_report.md, lista de arquivos, estados de verificação e instruções de reprodução.
