# E-Metra — Site institucional

Site estático, responsivo, com HTML semântico, CSS e JavaScript sem dependências de compilação. O diretório de publicação continua sendo `e-metra-site`.

## Desenvolvimento e validação local

`python -m http.server 8000` no diretório do site.

- A experiência usa capturas existentes de interfaces demonstrativas dos projetos. Não exibe dados reais de clientes nem resultados comerciais inventados. O meme.ia é apresentado somente por sua página principal pública, não pela sua gestão administrativa.
- A fotografia do fundador é a imagem original, encaixada dentro de uma proporção 4:5 com object-fit: contain.
- A animação de scroll é reversível, usa IntersectionObserver e requestAnimationFrame e respeita prefers-reduced-motion.
- O diagnóstico comercial em três etapas prepara uma mensagem para o WhatsApp oficial (+55 42 98865-6728). Nenhum dado é enviado pelo site nem persistido. O visitante confirma o envio no WhatsApp; abrir o aplicativo não é uma conversão confirmada.
- O rastreamento Vercel Analytics existente é mantido. Eventos anônimos continuam disponíveis por `emetra:interaction`; mediante opção de medição, são enviados também ao dataLayer. Não configure IDs de anúncios fictícios. GA4, GTM, Meta e Google Ads exigem IDs reais e configuração complementar de consentimento e conversões. UTMs são incluídas na mensagem de diagnóstico, quando presentes.
- O sitemap, a URL canônica e metadados sociais permanecem no domínio oficial.
