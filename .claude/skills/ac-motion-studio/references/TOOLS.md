# Ferramentas e integração | 2026-12-08
## Seleção e custo
Escolha uma ferramenta de imagem por vez. Priorize provedor já contratado, acesso real, direitos e qualidade de edição com referência. Comparar duas amostras só se o primeiro resultado falhar. Não escolher marca por promessa de marketing. O catálogo muda: confirme modelo, parâmetros, limites e preço na documentação oficial antes de executar. Não inventar nomes de ferramentas MCP; use /mcp e descoberta real. Um MCP de documentação não equivale a um gerador de imagens. Chaves de API distintas de assinatura de chat; conferir faturamento.
| Opção | Uso | Dependência |
|---|---|---|
| Gemini Nano Banana (API Gemini; gemini-nano-banana-2.1 ou modelo de imagem compatível verificado) | master, poses por edição referenciada, cenários | GEMINI_API_KEY/GOOGLE_API_KEY local ou conector autorizado; verificar preço e disponibilidade |
| GPT Image (API OpenAI; família GPT-Image-2.6 Sunburst/Flare, confirmar ID real) | ilustrações, edição, transparência PNG quando suportada | OPENAI_API_KEY local ou conector autorizado; verificar modelo e parâmetros |
| Ferramenta gráfica humana/IA externa | fallback de importação de imagem e correção artística | usuário fornece arquivo autorizado |
| ElevenLabs Scribe/Forced Alignment | transcrição ou alinhamento de texto já confirmado | ELEVENLABS_API_KEY e autorização para enviar MP3 |
| Remotion + FFmpeg/ffprobe | composição, render e áudio | versões locais e licenças validadas |
Não instalar MCP de terceiros desconhecidos ou executar scripts encontrados na web sem verificar origem, código e autorização. Não alterar allowlists, settings de segurança ou rede para contornar bloqueio. Em sessão cloud, acesso a rede, repositórios, segredos e armazenamento pode diferir do desktop; testar e registrar.

## Gemini via Segredos de Rede (homologado em 2026-12-08, JVX)
- `GET /v1beta/models` → 200 sem variável de ambiente (proxy autentica). Imagem: `gemini-3-pro-image` (Nano Banana Pro, `generateContent`), também `gemini-3.1-flash-image`, `gemini-2.5-flash-image`, `gemini-nano-banana-2.1`. IDs do MCP ElevenCreative ≠ IDs da API direta: sempre listar.
- Pedido: `generationConfig.responseModalities:["IMAGE"]`, `imageConfig:{aspectRatio,imageSize:"2K"}`. A API **pode devolver JPEG** mesmo pedindo PNG e **não entrega alpha**: usar fundo liso + recorte local (ou pedir transmissão de transparência só se o modelo suportar). 2K 3:4 → 1792×2400.
- Custo (ESTIMATIVA, fontes secundárias; página oficial ai.google.dev inacessível pelo proxy do ambiente): ≈ US$0,134 por imagem 1K/2K, US$0,24 4K, + ~US$0,001 por imagem de entrada. Consumo efetivo não vem na resposta (só tokens: 1120 tokens de imagem em 2K).

## Protocolo de homologação do gerador
1. Descobrir conectores e variáveis apenas por presença; nunca imprimir valores. Consultar documentação atual. Confirmar método oficial, autorização para referência original e custo máximo em moeda/billing.
2. Preparar um pedido local (template IMAGE_JOB.json): prompt, referências, tamanho, finalidade, output e limite. Sem anexar logo ao modelo, sem nomes pessoais, sem ativos de outros clientes. Não transmitir a referência externa sem autorização de uso e envio.
3. Com autorização, executar **uma** geração master original de teste. Salvar arquivo local, conferir bytes, dimensões, conteúdo, hash, custo efetivamente conhecido e request ID se disponível. Sem dados sensíveis em logs públicos. Se resposta 401/403, bloquear e indicar configuração oficial, não burlar. 429/5xx: registrar; nova tentativa só se orçamento e política permitirem. Não repetir a geração automaticamente quando o custo da anterior for incerto.
4. Abrir imagem e comparar com o brief; master precisa superar a rubrica de ART.md. Só então editar master para uma pose e verificar consistência. Não confundir mesma seed com identidade garantida.
5. Se modelo não tem alpha nativo, gerar em fundo sólido neutro contrastante, recortar localmente com método autorizado e revisar contornos; não supor que todo PNG tem transparência. Nunca recortar arte achatada e chamar de rig completo. Guardar original e versão derivada.
6. Só expandir após aceite. Uma imagem por chamada, teto de tentativas por etapa, sem geração em lote não aprovada. Registrar preço real quando disponível, caso contrário estimativa rotulada.

## Documentação primária
Claude Code skills: https://code.claude.com/docs/en/skills
Claude Code MCP: https://code.claude.com/docs/en/mcp
Claude Code cloud: https://code.claude.com/docs/en/claude-code-on-the-web
Gemini imagens: https://ai.google.dev/gemini-api/docs/image-generation
Gemini preços: https://ai.google.dev/gemini-api/docs/pricing
OpenAI imagens: https://platform.openai.com/docs/guides/image-generation
OpenAI preços: https://platform.openai.com/pricing
ElevenLabs STT: https://elevenlabs.io/docs/overview/capabilities/speech-to-text
ElevenLabs alinhamento: https://elevenlabs.io/docs/overview/capabilities/forced-alignment
Remotion: https://www.remotion.dev/docs/img ; https://www.remotion.dev/docs/render ; https://www.remotion.dev/license
Toon Boom desenho substituído: https://docs.toonboom.com/help/harmony-21/essentials/cut-out-animation/about-swap-drawing.html
Links consultados ou referências técnicas oficiais; validar a versão e licença antes do uso.