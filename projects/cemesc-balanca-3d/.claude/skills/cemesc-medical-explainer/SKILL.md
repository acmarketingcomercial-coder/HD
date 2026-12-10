---
name: cemesc-medical-explainer
description: Planejar, produzir, renderizar e auditar vídeos educativos em 3D médico realista para a CEMESC, com roteiro bloqueado, storyboard causal, Blender/Remotion, anatomia licenciada, Sound Design por acontecimentos, QA e evidências. Use neste episódio de emagrecimento saudável e apenas no escopo do projeto CEMESC.
---
# Skill AC Motion Studio — Medical 3D Explainer | v1.0
## 0. Ative só dentro de projects/cemesc-balanca-3d
Não impor esta skill como regra para outros clientes/campanhas. Respeite copy, assets e briefing do episódio. Pasta atual precisa ser o diretório do projeto; detectar se pai é repositório HD com outros trabalhos e isolar.

## 1. Conteúdo antes de cena
Ler brief/01_NARRACAO.md e separar beats, mas NÃO alterar palavras. Ler brief/04_VALIDACAO_MEDICA.md e identificar termos causais/condicionais; nenhuma cena pode contradizê-los. Construir duas colunas: "palavras / demonstração cinematográfica que comprova ou explica". Se uma linha tem só decoração, reformular VISUAL, nunca narrativa aprovada.

## 2. Gancho -> loop -> payoff
Abrir com o número em queda e uma pergunta. Prometer a vesícula (sem antecipar logo), conectar água e músculo, risco, revelação. Reabrir a curiosidade depois do risco, mostrando o pós-dieta. Fechar o loop pela mesma balança e pela pergunta sobre o corpo. A logo aparece só no último ato.

## 3. Realismo responsável
Modelos com origem e licença. Corpo e órgãos coerentes; abdomen e vesícula anatomicamente revisados. Realismo exige precisão, não shaders brilhantes. Não construir órgãos por primitive booleans que criem geometria incorreta; esses podem servir para objeto balança e maquetes provisórias, nunca para close anatômico definitivo. Comparação água/gordura/músculo é infografia anatômica didática, indicar visualmente a natureza ilustrativa e evitar proporções. Não criar imagens de paciente/médico falso.

## 4. Blender + Remotion
Usar Blender para material PBR, órgão revisado, cutaway e câmera. Usar Remotion para sincronização, legenda, interposição visual, imagens originais e final. Resolver gaps/normal/seams em close. Scripts e cenas reprodutíveis, paths relativos. GPU adaptativa. Primeiro renderizar animatic COMPLETO; depois elevar três hero-shots; render integral outra vez. Evitar ciclo de 12 segundos isolados.

## 5. Som acoplado à imagem
Cada movimento importante pode ter uma assinatura material/profundidade própria; evitar música de terror e whooshes universais. A palavra "vesícula" merece pausa e espaço; "o que acontece depois?" muda o motivo musical. Reusar som da balança no início e na revelação final para callback. Sem sons de órgãos supostamente gravados.

## 6. Logos/rostos/copy
Usar PNG oficial como imagem inteira e original e foto humana sem retoque facial. Não gerar em IA versões "parecidas". "No CEMESC" literal. Nunca inventar CRN/CRM/contato/preço. QR, fita métrica, título, selo ou callout somente quando ajudarem a compreender.

## 7. Testes e estados
QA por cena, duração, som, cena médica, copy, licença. Saídas APROVÁVEL (aguarda aceite), AJUSTAR e REPROVADO. Ninguém publica sem revisão humana. Registros de fonte, hash e licenças são outputs obrigatórios. Se ativo faltante, avançar com preview marcado e relatório de impedimento, em vez de inventar.

## 8. Documentos obrigatórios
CLAUDE_PROMPT.md; brief/01_NARRACAO.md; brief/02_STORYBOARD.md; brief/03_BIBLIOTECA.md; brief/04_VALIDACAO_MEDICA.md; brief/05_PRODUCAO_QA.md; brief/06_AUDIO.md; brief/07_STATUS_ENTREGA.md; assets/manifest.json.
