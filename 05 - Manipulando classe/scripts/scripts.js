const container = document.getElementById("container");
container.classList.add("qualquer_coisa");
container.classList.add("ativo");
container.classList.remove("qualquer_coisa");
container.classList.toggle("invisivel");
console.log(container.classList.contains("ativo"));
console.log(container.classList.contains("card"));

if (container.classList.contains("ativo")) {
  console.log("A caixa está ativa");
}
