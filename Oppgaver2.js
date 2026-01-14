//Spørsmål 1
console.log("Dette er spørsmål 1");


let tall = Number(prompt("Skriv inn et tall"));
if (tall % 2 === 0) {
    alert("tallet er et partall");
}
else {
    alert("Tallet er et oddetall");
}

//Spørsmål 2
console.log("Dette er spørsmål 1");

let alder = Number(prompt("Skriv inn alderen din"));

if (alder <0 || alder > 130) {
    alert("Skriv et gyldig tall");
}
else if (alder < 13) {
    alert("Du er barn")
}
else if (alder < 19) {
    alert("du er tenåring");
}
else if (alder < 64) {
    alert("Du er våksen ");
}
else {
    alert("Du er pensjonist");
}



//Spørsmål 3
console.log("Dette er spørsmål 3");

let RiktigBrukerNavn = "Eskil"
let RiktigPassord = "1234"

let username = prompt("Hva er ditt Bruker Navn")
let password = prompt("Hva er Passordet ditt")

if (RiktigPassord == password && RiktigBrukerNavn == username) {
   alert("Du har logget inn")
} else {
     alert("Bruker Navn eller Passord er feil. Prøv igjen")
}



//Spørsmål 4
console.log("Dette er ssørsmål 4");

let måned = Number(prompt("Skriv inn en måned (1-12)"))

if (måned === 12 || måned === 1 || måned === 2) {
    alert("Det er vinter ");
}
else if (måned >= 3 && måned <= 5) {
    alert("Det er vår");
}
else if (måned >= 6 && måned <= 8) {
    alert("Det er sommer");
}
else if (måned >= 9 && måned <= 11) {
    alert("Det er høst");
}
else {
    alert("ugyldig måned. skriv et tall mellom 1 og 12");
}



//Spørsmål 5
console.log("Dette er spørsmål 5");

let vekt = Number(prompt("Skriv inn vekten din i KG"));

let høyde = Number(prompt("Skriv inn høyden din i meter"));

let bmi = vekt / (høyde * høyde);

if (bmi < 18.5) {
    alert("Du er undervektig");
}
else if (bmi < 25) {
    alert("Du er ikke undervektig eller overvektig");
}
else if (bmi < 30) {
    alert("Du er overvektig");
}
else {
    alert("Du har fedme");
}



//Spørsmål 6
console.log("Dette er oppgave 6");
let Alder = Number(prompt("Skriv inn alderen din"));

if (Alder < 13) {
    alert("Barn: Billetpris 50 kr");
}

else if (Alder >= 13 && Alder < 18) {
    alert("Student: billetpris 80 kr");
}

else if (Alder >= 18 && Alder < 65) {
    alert("Voksen: Billetpris 120 kr");
}

else if (Alder >= 65) {
    alert("Pernsjonist: Billetpris 70 kr");
}

else {
    alert("Ugyldig alder");
}

