// Troca o src/app pela etapa escolhida. Uso: npm run etapa 3
// ATENÇÃO: substitui todo o src/app. O que foi digitado ao vivo em src/app é perdido.
import { cpSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const raiz = join(import.meta.dirname, '..');
const pastaEtapas = join(raiz, 'etapas');
const etapas = readdirSync(pastaEtapas).filter(nome => /^\d\d-/.test(nome)).sort();

const pedido = process.argv[2];
const escolhida = etapas.find(nome => Number(nome.slice(0, 2)) === Number(pedido));

if (!escolhida) {
  console.log('Uso: npm run etapa <número>\n');
  etapas.forEach(nome => console.log('  ' + Number(nome.slice(0, 2)) + ' · ' + nome.slice(3).replaceAll('-', ' ')));
  process.exit(pedido ? 1 : 0);
}

const origem = join(pastaEtapas, escolhida, 'app');
const destino = join(raiz, 'src', 'app');
if (!existsSync(origem)) {
  console.error(`Etapa incompleta: falta ${origem}`);
  process.exit(1);
}

rmSync(destino, { recursive: true, force: true });
cpSync(origem, destino, { recursive: true });

console.log(`src/app agora está na etapa ${escolhida}.`);
console.log(`Roteiro: etapas/${escolhida}/LEIA.md`);
console.log('Dica: no navegador, apague o token antes (botão Sair ou Application → Local Storage).');
