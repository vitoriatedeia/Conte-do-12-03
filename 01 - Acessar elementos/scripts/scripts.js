// console.log("Estou aqui!");

const titulo = document.getElementById("titulo"); //Criação de variável. 'getElementById' pega o elemento do id
const inputNome = document.getElementById("nome");
const paragrafos = document.getElementsByClassName("paragrafo");
const itens = document.getElementsByClassName("item");
const itensP = document.getElementsByTagName("p");
const textCard1 = document.querySelector(".card p");
const textCard2 = document.querySelector(".card #paragrafo2");
const nome = document.getElementsByName("nome");
console.log(nome);

function getEmail() {
  const email = document.getElementById("email");

  console.log(email.value);
}

console.log(titulo); // Pega o texto inteiro
console.log(titulo.textContent); // Pega só o texto
console.log(inputNome);
console.log(inputNome.value);
console.log(paragrafos[0]);
console.log(paragrafos[1]);
console.log(paragrafos[0].textContent);
console.log(paragrafos[1].textContent);
console.log((itens[0].textContent = "Item 1 modificado!"));
console.log(itensP[3]);
console.log(textCard1.textContent);
console.log(textCard2.textContent);
// console.log(cards.length);
// const frutas = ["Banana", "Maça", "Pitaya"];
// Array
