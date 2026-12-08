# JVX — Gate 0: ferramentas de arte, prompts e pipeline (2026-12-08)
Status: **PLANEJADO / BLOCKED para geração** — nenhuma chamada paga, nenhum arquivo enviado a terceiros, nenhum push.

## 1. Diagnóstico do ambiente (executado)
- Preflight da skill: Node 22.23.5, git, ffmpeg/ffprobe 6.1, Python 3.13, Remotion instalado; branch `feat/jvx-family-wifi-2d` (fast-forward até `df4df97`, contém o checkpoint `1cdf788`). Os 5 ativos presentes e SHA-256 **conferidos (OK)**.
- Chaves de API no ambiente (presença apenas): `GEMINI_API_KEY`, `GOOGLE_API_KEY`, `OPENAI_API_KEY`, `ELEVENLABS_API_KEY` → **todas ausentes**.
- Rede (HEAD sem credencial, sem dados): `generativelanguage.googleapis.com` alcançável (HTTP 404 do servidor); `api.openai.com` e `api.elevenlabs.io` sem resposta (bloqueio de proxy). Nada de API direta funciona sem chave; OpenAI direta está bloqueada pela rede do ambiente.
- MCP realmente conectado com geração de imagem: **ElevenLabs (ElevenCreative)** — `creative_generate_image`/`creative_edit_image`, com modelos Google (`gemini-nano-banana-2.1`, `gemini-nano-banana-3`, `gemini-3-pro-image`) e OpenAI (`gpt-image-2`, `gpt-image-2.5/2.6 flare/sunburst`), além de Seedream, FLUX, Krea, Recraft etc. Higgsfield: somente leitura (não gera). Não há MCP Gemini/OpenAI próprio.
- **Bloqueio financeiro:** `account_get_usage` → plano **starter, status `past_due`**, 0 de 37.505 créditos usados. Conta inadimplente: não gerar até regularizar (e a memória da agência já registra a mesma situação). Custo por imagem em créditos ElevenCreative **não verificado** (o schema do modelo não informa preço).
- Scribe/alinhamento: `eleven_scribe_v1` existe no MCP (transcrição com timestamps); **requer enviar os MP3 → exige sua autorização específica**, e a conta está `past_due`. Forced Alignment (texto já confirmado + áudio) tem a mesma exigência; não há ferramenta dedicada exposta no MCP, só pela API (`api.elevenlabs.io`, hoje bloqueada, e sem chave).

## 2. Recomendação
**Rota A (recomendada): Nano Banana (Google) via API Gemini com chave própria da agência**, na ordem: `gemini-nano-banana-3` (se disponível na conta: edição localizada, **fundo transparente**, até 8K, consistência de personagem) → fallback `gemini-nano-banana-2.1`/`gemini-3-pro-image` (melhor para edição com referência e consistência). Motivos: edição "mantenha X, mude Y" com a master aprovada como referência (o ponto crítico do projeto), melhor retenção de identidade entre poses, resolução alta, custo por imagem previsível por faturamento próprio da agência.
**Rota B: GPT Image (`gpt-image-2.6-sunburst`)** — melhor para texto em cena e tem `background: transparent` nativo + até 10 referências; custo conhecido em API: ~US$0,21/imagem 1K quadrada em qualidade alta, ~US$0,17 em 1024×1536 (fonte não oficial, ver [Pymnts](https://www.pymnts.com/?p=3674068), [artificialanalysis](https://artificialanalysis.ai/image/models/gpt-image-2)); validar na [página oficial de preços](https://platform.openai.com/pricing). Preço Gemini **não verificado** (a busca não retornou; ver [Gemini pricing](https://ai.google.dev/gemini-api/docs/pricing)).
**Rota C (se quiser usar o que já está conectado):** ElevenCreative MCP com os mesmos modelos — só após regularizar a conta e definir o teto de créditos. Operacionalmente é a única que funciona hoje sem configurar nada, mas está `past_due`.
**Estilo:** aplicar "pranchas master" em 2 tentativas por provedor no máximo; comparar apenas se a primeira falhar na rubrica.

## 3. Configuração necessária (nada foi feito)
1. Escolher a rota (A recomendada). 2. Rota A/B: criar a chave no console do provedor e salvá-la como **credencial do ambiente via `request_credential`** (host `generativelanguage.googleapis.com` ou `api.openai.com` — OpenAI precisa liberar o host na rede do ambiente); nunca em chat/arquivo. Rota C: regularizar a assinatura ElevenLabs. 3. Autorização expressa para envio de prompts/imagens (sem referência de terceiros, sem logo, sem áudio) e teto de custo/requisições. 4. Para transcrição: autorização específica para enviar os 3 MP3 ao Scribe (ou eu entrego a transcrição manual após sua escuta).

## 4. Orçamento mínimo da primeira geração de teste (estimativa)
Teto sugerido: **5 requisições**, nesta ordem: (1) prancha master pai+filho; (2) 1 correção se reprovada na rubrica; (3) styleframe do quarto/bronca editado a partir da master aprovada; (4) 1 correção; (5) reserva. Custo com Rota B: ≈ 5 × US$0,17–0,25 ≈ **US$1–1,25** (rótulo: estimativa, preço de terceiros). Rota A: **não verificado** (esperado da mesma ordem de grandeza; confirmar na página de preços antes). Rota C: créditos ElevenCreative por imagem **não verificados** — só após `account_get_usage` mostrar status ativo. Transcrição Scribe: ~1 min de áudio — custo desprezível, mas não verificado.

## 5. Prompts técnicos (para o gerador; sem referência de terceiros anexada)
### Prompt A — prancha master
> Ilustração conceitual de personagens (model sheet), cartoon 2D tradicional desenhado à mão para animação, retrato 2:3, fundo liso cinza claro #BFBFBF sem sombra no chão. Dois personagens originais de uma família brasileira de classe média, lado a lado, de corpo inteiro, ligeiramente em 3/4, mesma escala e mesmo traço, alturas relativas fixas (o pai é um pouco mais alto que o filho).
> PAI: homem de cerca de 45 anos, levemente barrigudo, bigode discreto escuro, cabelo curto escuro com entradas, nariz grande e expressivo, sobrancelhas grossas; camisa polo azul, bermuda cáqui, chinelos de dedo. Postura de quem está certo e impaciente: peito para a frente, uma mão apontando o dedo, boca aberta em bronca, mas amigável (não agressivo).
> FILHO: adolescente de cerca de 16 anos, magro, cabelo castanho bagunçado, óculos redondos, camiseta laranja, calça jeans azul, tênis; postura relaxada, torto, sorriso discreto, olhar de canto, uma sobrancelha levantada, mãos coerentes.
> Estilo: traço orgânico com variação de espessura, contorno escuro bem definido, caricatura expressiva, anatomia estilizada e assimétrica, cores chapadas, sombras simples em blocos, volume gráfico e perspectiva leves, personalidade forte mesmo parado. Cores naturais de pele; sem neon; sem brilho 3D; sem estética de vetor corporativo; sem texto, marcas, logos ou mascotes. Mãos com cinco dedos legíveis. Inclua abaixo uma fileira de 4 cabeças de cada personagem em expressões: neutro, irritado, surpreso, debochado.
> Manter exatamente: proporções, roupas e cores acima. Resolução alta, bordas limpas para recorte.
### Prompt B — styleframe do gancho (edição, só após a master aprovada; anexar SOMENTE a master gerada)
> Edite a partir da imagem de referência (prancha master aprovada: Image 1 fornece identidade, roupas, proporções e traço dos dois personagens). Crie um quadro 9:16 de cartoon 2D: quarto brasileiro simples à noite, janela com lua crescente, mesa de computador com monitor mostrando um jogo, cadeira, porta aberta à direita. O FILHO sentado de lado ao computador jogando, olhando de canto para trás com sobrancelha levantada; o PAI entrando pela porta, em pose de apontar o dedo e bronca, boca aberta. Plano médio em perspectiva de 3/4, relógio de parede marcando tarde da noite, tons de parede azul-acinzentado e madeira; sem luxo, sem neon.
> Preservar: rostos, roupas, cores, proporções e traço de cada personagem exatamente como na master. Não copiar nenhuma cena existente; sem texto nem logos.
### Prompts de poses/expressões (após aprovação)
Template: "Edite a imagem master. Mude: [pose/expressão]. Preserve: rosto, cabelo, roupas, cores, proporção, traço, escala e enquadramento idênticos; mesmo tamanho de tela; fundo liso #BFBFBF." Uma pose por chamada.

## 6. De ilustração a ativo Remotion (sem rig universal)
1. Original salvo em `assets/jvx/art/_raw/` (ignorado no Git) com SHA-256 e custo no job JSON.
2. Fundo: usar transparência nativa quando o modelo suportar; senão fundo liso #BFBFBF e **remoção local** por flood-fill/máscara de cor com PIL/NumPy (já instalados), revisão de bordas em fundo claro e escuro. Sem serviços externos de recorte sem autorização.
3. Recorte por pose/cabeça, trim, escala, e geração do `manifest.json` v2 (`size`, `anchor`, `facing`). Validar com `check-art.mjs`.
4. Trocas de boca/olhos/expressão: gerar por **edição mantendo o enquadramento idêntico**; extrair a região da cabeça por diferença com a pose-base e registrar como overlay/`expressions` (substituição de desenho). Braço de apontar: só se a pose exigir e a arte tiver a parte oculta completa; senão trocar a pose inteira.
5. Cenários: gerar plates em camadas (fundo/móveis) ou plano único com personagens por cima; perspectiva e luz consistentes.
6. Logo A-003: só camada PNG real na composição, nunca enviada ao gerador.
7. Remotion: `LayeredCharacter.tsx` (`PoseView`) já existente; câmera/hold/tilt/blink por quadros.

## 7. Transcrição e sincronização
Mantidos: timeline preliminar 1489 quadros/62,04 s (hipótese). Opções: (a) sua escuta/transcrição → eu aplico; (b) Scribe com timestamps de palavras via `import_scribe.py` após sua autorização específica de envio dos 3 MP3 (e conta ativa); (c) Forced Alignment com texto confirmado (precisa chave e liberação de rede). Palavras ≠ fonemas: visemas continuam aproximação até revisão humana.

## 8. Pendências / decisões suas
Rota de arte; regularização/credencial; teto de custo; autorização de envio (prompts/master) e de Scribe; licença Remotion, direitos das vozes ElevenLabs e da arte gerada (termos do provedor).
