# ÓRBITA — Atlas Cósmico

Uma experiência educativa e responsiva para explorar os oito planetas do Sistema Solar.

## Abrir no navegador

A aplicação é estática: não precisa de servidor de aplicação, banco de dados, API key, Node.js ou compilação. Abra \`index.html\` em um navegador ou publique a pasta \`orbita\` em qualquer hospedagem de sites estáticos.

## Arquivos

- \`index.html\`: estrutura semântica, conteúdo e metadados.
- \`styles.css\`: estilos, responsividade, efeitos visuais e animações do atlas.
- \`app.js\`: catálogo dos oito planetas e interações da navegação.
- \`exploded.html\`: laboratório de estrutura interna da Terra.
- \`exploded.css\`: estilos da vista explodida.
- \`exploded.js\`: modelo 3D, seleção de camadas e perfil PREM.
- \`favicon.svg\`: ícone vetorial.

## Atlas principal

- Selecione qualquer um dos oito planetas.
- Use os botões anterior/próximo ou as setas esquerda/direita do teclado.
- Em celular, deslize horizontalmente sobre a área principal do planeta.
- Consulte os dados e a escala visual de cada planeta.

## Laboratório 3D — Vista Explodida da Terra

A vista explodida está disponível **somente para a Terra** nesta etapa. O atlas principal continua apresentando os oito planetas, mas o laboratório interno não oferece modelos provisórios para os outros mundos.

O modelo terrestre inclui:
- Corte 3D com seis regiões principais: crosta, manto superior, zona de transição, manto inferior, núcleo externo e núcleo interno.
- Separação gradual das regiões, rotação, zoom e seleção por clique no próprio modelo.
- Inspetor com descrição, intervalo aproximado de profundidade, estado físico e densidade.
- Perfil esquemático de densidade e velocidade das ondas P com pontos de referência do modelo PREM.

A geometria é didática e **não está em escala**. As espessuras visuais foram ampliadas para deixar as regiões legíveis. Os limites e os valores geofísicos são aproximados; não representam uma observação direta do interior terrestre. O núcleo externo é modelado como líquido e o núcleo interno como sólido.

A página usa Three.js via CDN e WebGL, sem etapa de build ou instalação local.

## Conteúdo e precisão

Os números astronômicos são aproximados e apresentados para fins educativos. Diâmetros equatoriais, distâncias médias ao Sol, períodos orbitais e temperaturas são arredondados.

Referências de estudo e inspiração:
- Earth Layer Visualiser — https://github.com/conwayjw97/Earth-Layer-Visualiser
- Solar System 3D — https://github.com/N3rson/Solar-System-3D
- Solar System Model — https://github.com/KyleGough/solar-system
- NASA Solar System Exploration — https://science.nasa.gov/solar-system/planets/
- NASA Planetary Fact Sheet — https://nssdc.gsfc.nasa.gov/planetary/factsheet/

## Créditos das texturas

As texturas planetárias vêm do **Solar System Scope / INOVE**: https://ssi.solarsystemscope.com/textures/ e são distribuídas sob a licença **Creative Commons Attribution 4.0 International (CC BY 4.0)**: https://creativecommons.org/licenses/by/4.0/. As imagens são mapas visuais de textura baseados parcialmente em dados e imagens planetárias da NASA; cores e áreas sem mapeamento podem ser interpretadas/estimadas pelos autores. Consulte a fonte original para detalhes da licença e atribuição completa. Este projeto não é afiliado à NASA.

## Acessibilidade e desempenho

O projeto inclui navegação por teclado no atlas, estados de foco, descrições alternativas e respeito à preferência \`prefers-reduced-motion\`. A vista 3D carrega Three.js e a textura terrestre por CDN; é necessária conexão com a internet para os recursos externos.