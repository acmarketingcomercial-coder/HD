# QA e gates de homologação
## G0 — ferramentas
PASS só com acesso real comprovado; preflight local apenas informa presença, não autenticação, qualidade ou licença. Se não houver autorização/capacidade, BLOCKED. Não executar geração paga em preflight.
## G1 — master visual
Abrir original e ampliado, avaliar ART.md, comparar estilo com referência sem copiar. Identidade, mãos, anatomia, expressão, perspectiva, resolução e direitos. Apresentar 1–2 candidatos e quadro do gancho. Sem arte aprovada, não começar render integral.
## G2 — piloto
Render 3–5 s com ação real, não apenas slideshow. Avaliar 0s/1s/2s/4s, sequência de frames e som. Boca não pode mexer durante silêncio; reação, eyeline, continuidade, gesto e timing coerentes; sem texturas/pivôs vazando. Inspecionar legibilidade no tamanho mobile. Se não puder assistir/escutar, declarar. Mostrar vídeo/frames para aprovação humana.
## G3 — peça
Verificar resolução, fps, duração, codecs, integridade, ausência de quadros pretos não intencionais, áudio não cortado, pico, loudness, sincronização, SRT, copy, logotipo real, fonte, contraste, margens, continuidade, claims e direitos. Revisar todos os cortes, abertura, payoff e assinatura. Comparar render com briefing. Entregar relatório com comando, arquivos e resultados reais, screenshots/contact sheet, teste executado ou pendente. APROVÁVEL / AJUSTAR / REPROVADO; aprovação final pertence ao usuário.
## Controle de custo
Definir limite de dinheiro e quantidade antes de gerar. Reusar assets aprovados e cache local; evitar lotes, re-render integral durante ajuste localizado e instalação de dependência desnecessária. Registrar custos conhecidos ou marcar não verificado.
## Segurança de repositório
Revisar git diff --cached e status; excluir arquivos sensíveis e mídias privadas de repo público. Não fazer push/merge/publicação sem autorização. Não contornar 403 nem expor credenciais.