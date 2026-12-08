# Direção artística e character design
## Art-First
Construir visual de qualidade antes do rig. Arte é julgada pelo frame parado, não por número de formas, linhas de código ou pivôs. A animação melhora uma boa ilustração, não resolve desenho pobre. SVG autoral produzido por ferramenta de ilustração pode ser excelente; não usar primitivas programáticas genéricas como atalho para personagem desenhado.

### Brief visual
Defina universo, época, contexto cultural, protagonista, intenção dramática, proporções, silhueta, roupa, anatomia estilizada, linguagem de linha (espessuras, curvas orgânicas), sombra, paleta, nível de detalhe e enquadramento. Cenários com perspectiva, objetos essenciais e luz consistente. Não encher espaço para parecer complexo. Faça um quadro de cena real e masters antes de detalhar. Para cartoon, procure atitude corporal, assimetria, contraste de formas, gestos e mãos legíveis. Evite anatomia de boneco modular, contorno rígido uniforme, rosto genérico e sensação de clipart de apresentação.
### Consistência
Master é fonte de identidade: preserve rosto, nariz, olhos, cabelo, proporções, roupas, acessórios e cores. Crie novas poses usando a imagem master aprovada como referência de edição, não reconstruindo por texto do zero. Comparar contato lado a lado, silhueta e proporções; não depender de seed. Ao corrigir, especificar somente alteração e invariantes. Cada pose deve servir a uma ação. Evite desenho de membros ocultos inexistentes; se parte necessária não está presente, gerar/ilustrar nova pose ou parte em vez de inventar deformação.
### Produção mínima
Comece por master de pai e filho no mesmo universo, depois uma cena de gancho. Preparar recortes individuais com alpha, pivôs, offsets e registro apenas onde o movimento exigir. Poses-chave podem ser integrais; olhos/boca/mãos substituíveis apenas nos planos que precisam. Plano fechado exige resolução compatível com o tamanho final. Inspecione bordas em fundo claro e escuro, sem halos ou dentes de serra. Não exigir rigs universais, três vistas ou dezenas de bocas sem necessidade narrativa.
### Rubrica artística (0–2 cada)
1. Silhueta/anatomia estilizada e leitura de proporções.
2. Traço, volume gráfico, sombra e acabamento.
3. Personalidade/acting facial e corporal, mãos expressivas.
4. Identidade e continuidade de personagem entre poses.
5. Perspectiva, composição e legibilidade no celular.
6. Fidelidade à direção e ausência de defeitos/cópias.
0 = falha, 1 = parcialmente atende, 2 = atende. Mínimo interno sugerido 10/12 sem zero, mais aprovação humana do master; não inventar pontuação se não houver inspeção. Faltas de marca/copy/fatos/direitos ou identidade alterada são falhas críticas independentemente da nota.
### Aprendizado de JVX (checkpoint 2026-12-08)
REPROVADO: protótipos de personagens feitos com formas geométricas por código (src/jvx/prototype-rejected/). Rig funcional não é aprovação estética. Não usar na peça. REFERÊNCIA: cartoon 2D tradicional com contornos escuros, caricatura, formas orgânicas, sombras chapadas, profundidade de cenário e atuação expressiva. A referência local não é desenho a copiar. Aprendizado vale para narrativa cartoon que pede ilustração; infográfico abstrato pode usar vetores simples.
### Aprendizado de integração (2026-12-08; vale como método, não como estilo universal)
Uma única geração com prompt narrativo (traço, anatomia, expressão, roupas, pose de atuação e proibições) produziu uma master utilizável; descrever **ação/atuação** por personagem foi decisivo. Resultado vem em fundo cinza, sem alpha e possivelmente JPEG: planejar o recorte local. Decisões estéticas da JVX (cartoon tradicional, polo/bermuda etc.) pertencem ao cliente e não são regra para outros clientes.
