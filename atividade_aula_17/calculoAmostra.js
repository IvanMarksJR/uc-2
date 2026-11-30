import PromtSync from "prompt-sync";

const entrada = PromtSync();

// O laboratório  Laboratório Brisa 

const Amostra1  = entrada("Altura da Amostra 1 (m): ");
const Amostra2 = entrada("Altura da Amostra 2 (m): ");

const media = (Amostra1 + Amostra2) /2;

console.log(`Média das alturas:  ${media.toFixed(2)} m²`)