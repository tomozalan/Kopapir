let jatekospontok = 0;
let geppontok = 0;

let globaljatekos1 = "";
let globaljatekos2 = "";
let activeuser;

const hibauz = document.getElementById("hibap");
const kinyertuz = document.getElementById("kinyert");

const STORAGE_KEY = "almafa";

function betoltesLocalStorage() {
    const adat = localStorage.getItem(STORAGE_KEY);
    if (!adat) {
        return [{ name: "superadmin", email: "superadmin@admin.hu", nyeresSzam: 0 }];
    }

    const lista = [];
    const sorok = adat.split(";");

    for (let i = 0; i < sorok.length; i++) {
        const reszek = sorok[i].split("|");
        lista.push({
            name: reszek[0] || "",
            email: reszek[1] || "",
            nyeresSzam: Number(reszek[2]) || 0
        });
    }

    return lista;
}

const felhasznalok = betoltesLocalStorage();

function mentesLocalStorage() {
    let szoveg = "";

    for (let i = 0; i < felhasznalok.length; i++) {
        const u = felhasznalok[i];
        szoveg += `${u.name}|${u.email}|${u.nyeresSzam}`;

        // Add ";" between users, but not after the last one
        if (i < felhasznalok.length - 1) {
            szoveg += ";";
        }
    }

    localStorage.setItem(STORAGE_KEY, szoveg);
}

function reg() {
    const nameInput = document.getElementById("name").value.trim();
    const emailInput = document.getElementById("email").value.trim();

    let nevkarkaterek = /^[áéíóöőúüűa-zA-ZÁÉÍÓÖŐÚÜŰ]{8,20}$/;
    let emailkarakterek = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nevkarkaterek.test(nameInput)) {
        hibauz.innerHTML = "A név minimum 8 és max. 20 betűből állhat, és csak betűket tartalmazhat";
        return;
    }

    if (!emailkarakterek.test(emailInput)) {
        hibauz.innerHTML = "A megadott email nem megfelelő formátumú!";
        return;
    }

    if (felhasznalok.some(user => user.name === nameInput)) {
        hibauz.innerHTML = "Már van felhasználó ezen néven!";
        return;
    }

    if (felhasznalok.some(user => user.email === emailInput)) {
        hibauz.innerHTML = "Már van felhasználó ezzel az e-mail címmel!";
        return;
    }

    felhasznalok.push({ name: nameInput, email: emailInput, nyeresSzam: 0 });
    mentesLocalStorage();
    hibauz.innerHTML = "Sikeres regisztráció!";
}

function ellenorzes() {
    const jatekos1 = document.getElementById("username1").value.trim();
    const jatekos2 = document.getElementById("username2").value.trim();
    const nameInput = document.getElementById("name").value.trim();
    const emailInput = document.getElementById("email").value.trim();

    const talaltFelhasznalo = felhasznalok.find(
        user => user.name === nameInput && user.email === emailInput
    );

    if (!talaltFelhasznalo) {
        hibauz.innerHTML = "Hibás név vagy e-mail cím, vagy még nem regisztráltál!";
        return;
    }

    activeuser = talaltFelhasznalo;
    globaljatekos1 = jatekos1;
    globaljatekos2 = jatekos2;

    hibauz.innerHTML = `Sikeres bejelentkezés! A te neved: ${jatekos1}, a gép neve ${jatekos2}`;
    document.getElementById("jatek1name").innerHTML = jatekos1;
    document.getElementById("jatek2name").innerHTML = jatekos2;
    document.getElementById("urlapid").style.display = "none";
    document.querySelector(".oldal").style.display = "block";
}

function jatszas(elem) {
    const valasztasok = ["ko", "papir", "ollo"];
    const gepvalasztas = valasztasok[Math.floor(Math.random() * 3)];

    document.getElementById("gepvalasztasid").src = `${gepvalasztas}.png`;

    const geppontid = document.getElementById("gepidpont");
    const tepontid = document.getElementById("teidpont");
    const kiiras = document.getElementById("eredmeny");

    let eredmeny;
    if (elem === gepvalasztas) {
        eredmeny = "Döntetlen!";
    } else if (
        (elem === "ko" && gepvalasztas === "ollo") ||
        (elem === "papir" && gepvalasztas === "ko") ||
        (elem === "ollo" && gepvalasztas === "papir")
    ) {
        eredmeny = `${globaljatekos1} nyert!`;
    } else {
        eredmeny = `${globaljatekos2} nyert!`;
    }

    kiiras.innerHTML = eredmeny;

    if (eredmeny === `${globaljatekos1} nyert!`) {
        jatekospontok++;
        tepontid.innerHTML = jatekospontok;

        if (jatekospontok === 10) {
            if (activeuser) {
                activeuser.nyeresSzam++;
                mentesLocalStorage();
            }
            document.querySelector(".nyert").style.display = "block";
            document.querySelector(".eltunteto").style.display = "none";
            kinyertuz.innerHTML = `${globaljatekos1} nyert! (Összes győzelem: ${activeuser ? activeuser.nyeresSzam : 0}) Szeretné újrakezdeni?`;
        }
    } else if (eredmeny === `${globaljatekos2} nyert!`) {
        geppontok++;
        geppontid.innerHTML = geppontok;

        if (geppontok === 10) {
            document.querySelector(".nyert").style.display = "block";
            document.querySelector(".eltunteto").style.display = "none";
            kinyertuz.innerHTML = `${globaljatekos2} nyert! Szeretné újrakezdeni?`;
        }
    }
}

function ujJatek() {
    document.querySelector(".eltunteto").style.display = "block";
    document.querySelector(".nyert").style.display = "none";
    jatekospontok = 0;
    geppontok = 0;
    document.getElementById("teidpont").innerHTML = 0;
    document.getElementById("gepidpont").innerHTML = 0;
    document.getElementById("eredmeny").innerHTML = "Eredmény:";
}