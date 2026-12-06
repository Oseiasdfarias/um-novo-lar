// Copia o logo e os ícones da pasta ../marca (fonte única da identidade) para dentro do site.
// Roda sozinho antes de `npm run dev` e `npm run build`.
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const site = join(dirname(fileURLToPath(import.meta.url)), '..');
const marca = join(site, '..', 'marca');
const destino = join(site, 'src', 'assets', 'marca');

// No GitHub a pasta ../marca não existe: usa os arquivos já sincronizados e versionados.
if (!existsSync(marca)) {
  console.log('pasta ../marca não encontrada; usando os arquivos da marca já presentes no site');
  process.exit(0);
}
mkdirSync(destino, { recursive: true });

// Logo: cor do texto vira currentColor (funciona no tema claro e no escuro); o ponto fica Laranja.
// Coordenadas arredondadas para 1 casa decimal: o arquivo cai a menos da metade.
const enxuga = (s) => s.replace(/(\d+\.\d)\d+/g, '$1');
for (const nome of ['logo-horizontal', 'logo-completo', 'monograma']) {
  let svg = readFileSync(join(marca, 'svg', `${nome}-escuro.svg`), 'utf8');
  svg = svg.replaceAll('fill="#2B2A28"', 'fill="currentColor"').replaceAll('stroke="#2B2A28"', 'stroke="currentColor"')
           .replaceAll('fill="#D96A16"', 'fill="var(--terra)"').replaceAll('fill="#C68B6B"', 'fill="var(--terra)"')
           .replace(/ width="\d+" height="\d+"/, '');
  writeFileSync(join(destino, `${nome}.svg`), enxuga(svg));
}
copyFileSync(join(marca, 'icones', 'icones.json'), join(destino, 'icones.json'));

// Favicon, ícone do iPhone e imagem de compartilhamento.
writeFileSync(join(site, 'public', 'favicon.svg'),
  enxuga(readFileSync(join(marca, 'svg', 'monograma-escuro.svg'), 'utf8')));
copyFileSync(join(marca, 'png', 'monograma-escuro.png'), join(site, 'public', 'apple-touch-icon.png'));
copyFileSync(join(marca, 'png', 'logo-completo-escuro.png'), join(site, 'public', 'og.png'));
console.log('marca sincronizada em src/assets/marca e public/');
