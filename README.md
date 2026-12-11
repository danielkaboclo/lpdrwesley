# V30 - ESTUDO PRIVADO, NAO PUBLICAR

Contem imagens de pacientes identificaveis e resultados fornecidos para avaliacao interna. Nao enviar ao GitHub, Vercel ou outros servicos publicos. A autorizacao por si so nao substitui as regras de anonimato e finalidade educativa do CFM. Para publicacao, usar uma versao sem essas fotografias, revisada pelo medico responsavel.

Abra index.html localmente para revisar a composicao. A V29 continua sendo a base sem imagens de pacientes. WhatsApp oficial segue pendente.

# Dr. Weslley Franco — Home / LP institucional

## Executar
Abra `index.html` ou sirva a pasta com `python -m http.server 8000`. HTML, CSS e JS nativos, sem dependências. Em Vercel, importe a pasta como projeto estático (framework Other, sem build).

## Configurar antes de publicar
- Preencha `whatsapp` em `js/config.js` com o número oficial no formato 55 + DDD + número. O domínio, Instagram e endereço estão reservados para futuras integrações; não são exibidos automaticamente.
- Confirme endereço completo e NAP, domínio, CRM, RQE e credenciais. Nenhuma especialidade ou pós-graduação foi anunciada sem validação.
- Obtenha revisão médica dos textos e autorização para imagens. As fotos de pacientes e placas de perda de peso não foram incluídas.
- Revise e complete as minutas de privacidade e cookies com o responsável LGPD.
- Remova o `noindex` da Home e políticas somente após aprovar o lançamento. Inclua canonical absoluto, og:image absoluto e dados estruturados completos (URL, endereço, telefone, sameAs), gere sitemap XML com URLs reais e referencie no robots.txt. Não há sitemap fictício.
- GA4/GTM/Meta Pixel não instalados; não há cookies analíticos. Se forem adicionados, exija consentimento prévio e não envie dados de saúde ou informações identificáveis a plataformas publicitárias. Há um evento DOM `site:whatsapp_click` local, sem transmissão a terceiros.
- Valide acessibilidade, Search Console, PageSpeed em produção e contatos oficiais.

## Escopo
Primeira versão da Home institucional, com âncoras para áreas de cuidado, acompanhamento, médico, clínica, FAQ e contato. O PDF recomenda 14 URLs na fase 1; as páginas de pilares, condições, Sobre, Contato e Obrigado não estão desenvolvidas nesta versão. As páginas legais são minutas. O monograma WF e as cores foram criados como proposta visual, não são identidade oficial confirmada.

## Revisão V3
Removidos o cartão sobre a foto principal, ilustrações decorativas dos tratamentos, traços dos subtítulos e bloco de citação. Mantida a seleção de áreas e demais interações.

## Revisão V4
Seletor de tratamentos substituído por três cards simultaneamente visíveis, sem ícones decorativos, com CTA individual, empilhados no celular. Mantidas as demais seções e as pendências de publicação da V3.

## Revisão V6
Removida a faixa inferior do hero (numeração, texto e indicação de rolagem). Ajustado o espaçamento do hero.

## Revisão V8
Hero centralizado em celulares e tablets até 1024px; desktop preservado.

## Revisão V10
Centralização das seções e dos cards em telas de até 1024px. Removidos os rótulos em caixa alta acima dos títulos das seções, inclusive no hero. Títulos H1/H2, identificação médica e navegação preservados.

## V13
Identidade marrom, dourado e marfim inspirada na marca fornecida. Monograma recortado da referência. Sem alegação de especialidade até confirmação de RQE.

## V16
Liquid Glass nos cards de atendimento e diferenciais. Títulos e descrições das seções após o hero centralizados, empilhados em todas as resoluções. Hero preservado.

## V17
Ritmo cromático com marfim, linho e marrom profundo. Seção do médico em duas colunas no desktop, centralizada e empilhada até 1024px. CTA final contrastante. Demais conteúdos e interações preservados.

## V19
Jornada com ciclo automático de 8 segundos enquanto visível, pausa manual e respeito à preferência de movimento reduzido.

## V20
Seção Sobre com fotografia integrada ao fundo marrom, composição invertida em relação ao hero e parallax leve. Layout centralizado até 1024px.

## V21
Cabeçalho flutuante com Liquid Glass em CSS, desfoque real do conteúdo durante a rolagem, menu responsivo até 1024px. Seção Sobre com texto à esquerda e fotografia original à direita no desktop. Mobile preservado. Sem novas dependências.

## V23
Menu Liquid Glass fixo sobre o hero, sem faixa de fundo externa. Contorno dourado discreto e ajuste de espaco do hero.

## V26
- FAQ: descricao centralizada e link sem sublinhado.
- Mobile/tablet: transicao sem emenda nas duas fotografias.

V27: assinatura horizontal do cabeçalho com o monograma e o lettering da referência visual; CRM em texto legível.

V28: alinhamento optico do monograma e centralizacao do CRM sob o nome no cabecalho.


V29: seção de experiências após a apresentação do médico. Link para busca pública de avaliações (não equivale a perfil verificado); substitua por URL oficial em js/config.js. O carrossel aparece quando houver relatos reais, autorizados, anonimizados e revisados em SITE_CONFIG.reviews. Nenhuma avaliação ou nota foi inventada. Fotos identificáveis de pacientes com resultados não estão no ZIP de publicação. Consulte o responsável médico e as regras do CFM antes de divulgar imagens ou relatos.
