'use strict'

class Artikal{
    constructor(id, naziv, cena, naStanju){
        this.id = id;
        this.naziv = naziv;
        this.cena = cena;
        this.naStanju = naStanju;
    }
}

class Filter{
    constructor(naStanju){
        this.naStanju = naStanju;
    }
}

const filter = new Filter(true);

const artikli = [
    new Artikal(1, "Mis", 50, false),
    new Artikal(2, "Tastatura", 80, true),
    new Artikal(3, "Monitor", 200, true),
    new Artikal(4, "Graficka kartica", 300, false),
    new Artikal(5, "Procesor", 200, true)
]

let tabela = document.querySelector("#artikli")

for(let artikal of artikli){
    let tr = document.createElement("tr");

    let tdId = document.createElement("td");
    let tdNaziv = document.createElement("td");
    let tdCena = document.createElement("td");
    let tdNaStanju = document.createElement("td");

    tdId.style.border = "1px solid black";
    tdNaziv.style.border = "1px solid black";
    tdCena.style.border = "1px solid black";
    tdNaStanju.style.border = "1px solid black";

    tdId.textContent = artikal.id;
    tdNaziv.textContent = artikal.naziv;
    tdCena.textContent = artikal.cena + "$";
    tdNaStanju.textContent = artikal.naStanju ? "Da" : "Ne";

    if(artikal.naStanju !== filter.naStanju){
        tr.style.backgroundColor = "red";
    }

    tr.appendChild(tdId);
    tr.appendChild(tdNaziv);
    tr.appendChild(tdCena);
    tr.appendChild(tdNaStanju);

    tabela.appendChild(tr);
}
