// teste.js — Testes em JavaScript puro (sem biblioteca)
// Funções de exemplo + verificações com relatório de aprovados/falhas.
// Como rodar: node teste.js

// ---------- Funções sendo testadas ----------
function somar(a, b) {
  return a + b;
}

function ehPar(numero) {
  return numero % 2 === 0;
}

function inverterTexto(texto) {
  return texto.split("").reverse().join("");
}

function maiorDaLista(lista) {
  if (lista.length === 0) return null;
  return Math.max(...lista);
}

function media(notas) {
  if (notas.length === 0) return 0;
  const total = notas.reduce((soma, n) => soma + n, 0);
  return total / notas.length;
}

function formatarMoeda(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

// ---------- Mini estrutura de testes ----------
let aprovados = 0;
let falhas = 0;

function verificar(nome, obtido, esperado) {
  const ok = JSON.stringify(obtido) === JSON.stringify(esperado);
  if (ok) {
    aprovados++;
    console.log(`✅ ${nome}: ${JSON.stringify(obtido)}`);
  } else {
    falhas++;
    console.log(
      `❌ ${nome}: esperado ${JSON.stringify(esperado)}, obtido ${JSON.stringify(obtido)}`
    );
  }
}

// ---------- Testes ----------
console.log("🧪 Rodando testes em JavaScript puro...\n");

verificar("somar(2, 3)", somar(2, 3), 5);
verificar("somar(-1, 1)", somar(-1, 1), 0);
verificar("ehPar(10)", ehPar(10), true);
verificar("ehPar(7)", ehPar(7), false);
verificar('inverterTexto("git")', inverterTexto("git"), "tig");
verificar("maiorDaLista([3, 9, 4])", maiorDaLista([3, 9, 4]), 9);
verificar("maiorDaLista([])", maiorDaLista([]), null);
verificar("media([8, 9, 10])", media([8, 9, 10]), 9);
verificar("media([])", media([]), 0);
verificar("formatarMoeda(12.5)", formatarMoeda(12.5), "R$ 12,50");

// ---------- Relatório ----------
const total = aprovados + falhas;
console.log("\n📋 Relatório de testes");
console.log(`   Total:     ${total}`);
console.log(`   Aprovados: ${aprovados}`);
console.log(`   Falhas:    ${falhas}`);

if (falhas === 0) {
  console.log("\n🎉 Todos os testes passaram!");
} else {
  console.log("\n⚠️  Alguns testes falharam. Verifique acima.");
  process.exitCode = 1;
}
