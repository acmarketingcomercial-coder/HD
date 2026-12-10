# PROMPT MESTRE PARA CLAUDE CODE | PRODUÇÃO COMPLETA | CEMESC BALANÇA 3D
## Configuração de execução recomendada
Modelo: Claude Sonnet (versão mais recente disponível na conta). Esforço: HIGH para planejamento inicial, anatomia, áudio e QA; MEDIUM para implementação rotineira. Ultracode: DESATIVADO inicialmente; ativar somente se testes reais demonstrarem necessidade de orquestração/revisão complexa. Priorizar custo de tokens sem sacrificar qualidade.
MODO: execução autônoma no Windows do usuário. Não pedir histórico da conversa. Não perguntar sobre decisões já documentadas. Este documento é a ordem de trabalho; os arquivos desta pasta são parte integrante, incluindo roteiro literal, storyboard, matriz médica, biblioteca e manifestos.

MISSÃO: PRODUZA AGORA um vídeo orgânico vertical COMPLETO para a CEMESC, "O que a balança não mostra": uma peça em animação 3D médica realista que transforma um aparente sucesso de emagrecimento rápido numa investigação visual dos efeitos possíveis de dietas muito restritivas. Narrativa viral autêntica com quebra de padrão, loop aberto específico sobre um órgão, duas descobertas, pergunta genuína, final institucional SÓ no encerramento. Não é uma aula, cartoon, template médico, PDF animado nem montagem de cards.

CONTEÚDO E APROVAÇÃO:
- Roteiro V03 integral e BLOQUEADO em brief/01_NARRACAO.md. Leia, preserve palavra por palavra, não "melhore", não encurte e não substitua o CTA.
- Storyboard 7 atos aprovado conceitualmente em brief/02_STORYBOARD.md. Personagem adulto não identificável; estética médica 3D realista; anatomia coerente; câmera entra no corpo para revelar água/massa muscular e vesícula de forma anatômica.
- Fatos e cautelas clínicas em brief/04_VALIDACAO_MEDICA.md. Riscos são probabilísticos; não diagnosticar nem prometer. Não representar transformação corporal grotesca, gorduras derretendo ou cálculos surgindo em segundos como fato literal.
- Serviços e contato: única identificação autorizada é "No CEMESC, você conta com atendimento em Nutrição com Mateus Ferreira." Não inventar CRN, especialidades adicionais, contato, CRM, endereço, preço nem agendamento concreto.
- Ativos: assets/manifest.json define SHA256 da logo atual e foto do nutricionista. Originais privados no ZIP local. IMPORTAR sem alterar, sem redesenhar logo, sem edição de rosto. Logotipo inteiro dentro do layout; não fabricar variante branca ou cromática. A referência de vídeo de motor é SOMENTE análise de mecanismo narrativo: não usar seus frames/sons no produto.

ANTES DE CODIFICAR — DIAGNÓSTICO MÍNIMO:
1. Checar git status, branch, path atual; NÃO alterar projetos AC-EP01, JVX/G&B ou o root package herdado. Trabalhar nesta pasta, branch já fornecida. Se alterações locais não relacionadas existirem, preservar.
2. Inventariar Node/npm, Python, Blender 5.2 LTS ou outra versão estável realmente presente, ffmpeg/ffprobe, Remotion e suas versões, GPU/memória/disco. Usar ferramentas instaladas, instalar localmente apenas dependências gratuitas de versão compatível; sem gastos nem credenciais.
3. Rodar "python scripts/verify_assets.py"; comparar hashes com o manifesto. Não tratar falta de áudio V03 como se estivesse disponível. Audio legado do repositório NÃO corresponde a esta produção.
4. Conferir licenças da fonte médica e materiais usados; registrar URL exata, nome, autor, licença, atribuição, checksum e data. Se precisar de autenticação/pagamento, trocar por fonte legal ou registrar pendência.

ESTRATÉGIA DE IMPLEMENTAÇÃO:
- VÍDEO-PRIMEIRO, mas com qualidade. Fase 1: projeto isolado Remotion + estrutura Blender/scripts + timing a partir de voz real ou scratch honesto. Fase 2: animatic de TODOS os atos, com movimentos legíveis e copy alinhada, não só 12s. Fase 3: 3 hero-shots representativos (balança e travessia; anatomia muscular/água; vesícula sob fígado) renderizados em 540p e revisados pelo próprio agente por imagens. Fase 4: render COMPLETO 1080x1920, 30fps, H.264 high profile/AAC, com 3D refinado, legendas e mix; QA instrumental + inspeção visual de frames reais. Se faltar locução final, entregar vídeo COMPLETO como preview de publicação BLOQUEADA, com silêncio/voz provisória lícita e relatório, nunca alegar "versão final".
- Blender para modelos complexos, materiais e câmeras 3D; Remotion para composição, montagem, tipografia, sincronização e render; FFmpeg para inspeção, encoding, concatenação de intermediários e áudio. Pode usar @remotion/three/React Three Fiber para elementos 3D leves se estáveis. Usar Blender Cycles/Eevee conforme equipamento; escolher LTS instalada e API real, consultar docs antes de scriptar.
- Gerar geometria/visualização médica SOMENTE com anatomia revisável. Procurar primeiro BodyParts3D CC BY 4.0 do arquivo oficial, isolando fígado, vesícula, dutos e torso. Conferir escala, orientações e junções; corrigir normais/interpenetrações/artefatos e UV antes de close-up. Z-Anatomy tem share-alike adicional e exige diligência; não usar por mera conveniência sem resolver licença.
- Distinguir modelo anatômico (órgãos) de representação didática (compartimentos de água, fadiga, passagem do tempo). Não transformar conceito abstrato de água corporal em reservatório literal. Não exibir números de peso nem resultados clínicos que pareçam um paciente real.
- Produzir identidade de cena cinematográfica: luz de estúdio suave, alto realismo PBR, profundidade, lente e movimento intencional, cutaways coerentes, materiais naturais, verde institucional apenas em UI editorial; jamais tingir fígado/músculos de verde. Evitar overlays de bolhas, HUD gigante, morph grotesco, rotoscopia de rostos, loops 2D sem semântica.
- Tratamento da referência: analisar ritmo, zoom-through, mecanismo demonstrado e resets narrativos, não copiar assets ou estilização cartoon. Três momentos de descoberta obrigatórios; o segundo loop "o que acontece depois da dieta?" precisa ter payoff visual.
- Cenas de cotidiano: filmagem licenciada sem rosto identificável ou cenário 3D de balança/roupas/escada. Evitar stock de corpo constrangido. Retrato real de Mateus somente nos segundos finais em escala compatível com sua resolução (430x765).
- Final: voltar à imagem da balança (pergunta deixa o público pensativo) e somente ENTÃO fechar com retrato real, logo inteira e CTA da narração. Sem CTA adicional antes disso. A peça não pode terminar abruptamente.

AUDIO E TIMING:
- A narração MP3 enviada pelo usuário ESTÁ em assets/private/narracao_v03_fornecida_pendente_conferencia.mp3, duração medida por FFprobe de 81,3975 segundos. Você deve ouvi-la e fazer a comparação palavra por palavra com a copy V03 BLOQUEADA; o envio não comprova correspondência, nem licencia o uso automaticamente. Priorize este MP3 FORNECIDO, verifique seu hash, escuta, inteligibilidade, conteúdo e sincronização. Se a voz divergir do roteiro V03, não reescreva a copy nem corte silenciosamente o áudio: relate a diferença e produza revisão marcada até resolução. Pode produzir scratch temporário LEGALMENTE para animatic integral, sinalizando áudio pendente e mantendo todo projeto parametrizado para substituição sem reconstrução.
- A duração vem do áudio (voz fornecida de 81,3975s; medir duração real com ffprobe e marcadores de frase, sem forçar estimativa anterior), NÃO impor 95s; timestamps reais com marcadores para cada frase, especialmente "Já vamos chegar nele", "É a vesícula", "Mas a história não termina", "Agora pensa comigo" e "No CEMESC".
- Sound Design sincronizado: balança, números, espaço interno, ambiente humano, revelação da vesícula, passagem do tempo, reflexão; trilha reduz nos pontos de revelação; sem whooshes repetidos e sem terror. Separar stems; evitar distorção, clipping, degraus. Gerar SRT preciso; legibilidade mobile em área segura.
- Sem arquivos obtidos do vídeo de referência para final. Não usar locuções antigas de outra pauta.

CÓDIGO / PASTAS A GERAR NESTE WORKSPACE:
src/ (Remotion, componentes, data-driven timeline, captions)
blender/ (scripts, cenas .blend, modelos revisados, renders)
assets/private/ (não versionar)
assets/licensed/ (arquivos e licenças registrados, NÃO publicar inadvertidamente)
scripts/ (aquisição com registro, check, render, QA)
renders/intermediate/ (frames / passes 3D)
outputs/ (mp4 review + final review + srt + stems + relatórios)
credits_assets.csv / cues.csv / storyboard_actual.csv.
Criar package.json e lockfile próprios sob esta pasta, sem afetar package.json raiz. Não inventar comandos; verificar que são executáveis no Windows PowerShell.

RENDER E QA OBRIGATÓRIOS:
- Após edição, renderizar a peça INTEIRA. Comparar cada frase da voz com o texto BLOQUEADO. Checar duração, fps, 1080x1920, frame inicial, quadros meio de cada ato, saída final, legendas, margens, anatomia, iluminação, shadow/alpha, consistência temporal, quadros pretos, picos áudio e cortes de fala.
- Gerar contato de QA (um frame por ato + transições); exportar preview 540p; escutar vídeo completo e relatar o que foi verificado manualmente pelo agente ou permanece sem escuta.
- Relatório final objetivo: arquivos criados, comandos realmente rodados, origem/hashes/licenças, pontos médicos pendentes, status APROVÁVEL/AJUSTAR/REPROVADO, recomendações de correção LOCAL, e o que falta para publicação. Não dizer "aprovado" sem aceite do responsável.
- Se sistema sem GPU / download legal / voz: usar a melhor alternativa realista disponível e produzir máximo COMPLETO, mas NÃO mascarar limitação com bonecos genéricos ou pseudo-realismo. Se for impossível garantir anatomia verdadeira, criar placeholder de revisão claramente marcado, não publicar.

EXECUTE INDEPENDENTEMENTE. Não peça aprovações intermediárias sobre decisões já aprovadas. Não faça merge ou publicação automática. Use skill local .claude/skills/cemesc-medical-explainer/SKILL.md quando necessário. Este pacote contém todos os dados criativos aprovados e as fontes necessárias, não depende do histórico do chat.
