const lista = document.getElementsByTagName("ul");
const paragrafo = document.createElement("p");
const item1 = document.createElement("li");
const item3 = document.createElement("li");
const item5 = document.createElement("li");

//"paragrafo.innerText = Meu primeiro paragrafovia javascript!"
paragrafo.textContent = "Meu primeiro paragrafo via javascript!";
paragrafo.style.color = "blue";
paragrafo.style.fontSize = "18px";
paragrafo.style.fontStyle = "italic";
console.log(paragrafo);

item1.textContent = "Item 1";
item3.textContent = "Item 3";
item5.textContent = "Item 5";

document.body.prepend(paragrafo);
document.body.appendChild(paragrafo);

//Item 1, Item 2, Item 4
lista[0].prepend(item1);

//Item 1, Item 2, **Item 3**, Item 4
lista[0].appendBefore(item3, lista[0].children[2]);
lista[0].appendChild(item5);
