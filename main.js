const valorConta = parseFloat(prompt("Valor da conta:"));
const pessoas = parseInt(prompt("Número de pessoas:"));
const servico = prompt("Vai ter 10% de serviço? (s/n):").trim().toLowerCase();

const total = servico === 's' ? valorConta * 1.10 : valorConta;
const valorPorPessoa = total / pessoas;

alert(`Cada pessoa paga: R$ ${valorPorPessoa.toFixed(2)}`);