let jatekospontok = 0
let geppontok = 0

let globaljatekos1 = "";
let globaljatekos2 = "";

const nameid = document.getElementById("name").value;
const emailid = document.getElementById("email").value;


const hibauz = document.getElementById("hibap")
const kinyertuz = document.getElementById("kinyert")

const felhasznalok = [
        {
            name : "superadmin",
            email : "superadmin@admin.hu",
            nyeresSzam : 0
        },
    ]

function vanmar(arr, keys) {
  const seen = new Set();

  for (const item of arr) {
    // Create a unique string signature from the target key values
    const signature = keys.map(key => `${key}:${item[key]}`).join('|');

    if (seen.has(signature)) {
      return true; // Duplicate found
    }
    seen.add(signature);
  }

  return false; // No duplicates
}

function reg() {
    let nevkarkaterek = /^[áéíóöőúüűa-zA-ZÁÉÍÓÖŐÚÜŰ]{8,20}$/;
    let emailkarakterek = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nevkarkaterek.test(nameid)) {
        if (emailkarakterek.test(emailid)) {
            
            const nevFoglalt = felhasznalok.some(user => user.name === nameid);
            const emailFoglalt = felhasznalok.some(user => user.email === emailid);

            if (nevFoglalt) {
                hibauz.innerHTML = `Már van felhasználó ezen néven`;
            } else if (emailFoglalt) {
                hibauz.innerHTML = `Már van felhasználó ezzel az e-mail címmel!`;
            } else {
                hibauz.innerHTML = `Sikeres regisztráció!`;
                felhasznalok.push({ name: nameid, email: emailid, nyeresSzam: 0 });
            }

        } else {
            hibauz.innerHTML = "A megadott email nem megfelelő formátumú!";
        }
    } else {
        hibauz.innerHTML = "A név minimum 8 és max. 20 betűből állhat, és csak betűket tartalmazhat";
    }
}

function ellenorzes() {

    const jatekos1 = document.getElementById("username1").value;
    const jatekos2 = document.getElementById("username2").value;

    let nevkarkaterek = /^[áéíóöőúüűa-zA-ZÁÉÍÓÖŐÚÜŰ]{8,20}$/;
    let emailkarakterek = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    //ide írd azt ami lecsekkolja hogy van-e már ilyen játékos
    
                hibauz.innerHTML =
                    `Sikeres bejelentkezés! A te neved: ${jatekos1}, a gép neve ${jatekos2}`;

                document.getElementById("jatek1name").innerHTML = jatekos1;
                document.getElementById("jatek2name").innerHTML = jatekos2;

                document.getElementById("urlapid").style.display = "none";
                document.querySelector(".oldal").style.display = "block";

                globaljatekos1 = jatekos1;
                globaljatekos2 = jatekos2;

        
}


function jatszas(elem){
    let rnd = Math.floor(Math.random() * 3)
    console.log(rnd)
    let valasztasok = ["ko", "papir", "ollo"]
    let gepvalasztas = valasztasok[rnd]

    const gepvalasztasid = document.getElementById("gepvalasztasid")
    gepvalasztasid.src=`${gepvalasztas}.png`

    const geppontid=document.getElementById("gepidpont")
    const tepontid=document.getElementById("teidpont")

    const kiiras = document.getElementById("eredmeny")

    let eredmeny
    if(elem == "ko")
    {
        if(gepvalasztas == "ko")
        {
            eredmeny = "Döntetlen!"
            kiiras.innerHTML = eredmeny;
        }
        else if(gepvalasztas == "papir")
        {
            eredmeny = `${globaljatekos2} nyert!`
            kiiras.innerHTML = eredmeny;
        }
        else
        {
            eredmeny = `${globaljatekos1} nyert!`
            kiiras.innerHTML = eredmeny;
        }
    }
    else if(elem == "papir")
    {
        if(gepvalasztas == "papir")
        {
            eredmeny = "Döntetlen!"
            kiiras.innerHTML = eredmeny;
        }
        else if(gepvalasztas == "ollo")
        {
            eredmeny = `${globaljatekos2} nyert!`
            kiiras.innerHTML = eredmeny;
        }
        else
        {
            eredmeny = `${globaljatekos1} nyert!`
            kiiras.innerHTML = eredmeny;
        }
    }
    else
    {
        if(gepvalasztas == "ollo")
        {
            eredmeny = "Döntetlen!"
            kiiras.innerHTML = eredmeny;
        }
        else if(gepvalasztas == "ko")
        {
            eredmeny = `${globaljatekos2} nyert!`
            kiiras.innerHTML = eredmeny;
        }
        else
        {
            eredmeny = `${globaljatekos1} nyert!`
            kiiras.innerHTML = eredmeny;
        }
    }

    if (eredmeny == `${globaljatekos1} nyert!`){
        jatekospontok++
        tepontid.innerHTML = jatekospontok
        if(jatekospontok == 10){
            document.querySelector(".nyert").style.display = "block";
            document.querySelector(".eltunteto").style.display = "none";
            kinyertuz.innerHTML = `${globaljatekos1} nyert! Szeretné újrakezdeni?`
        }
    }
    else if(eredmeny == `${globaljatekos2} nyert!`){
        geppontok++
        geppontid.innerHTML= geppontok
        if(geppontok == 10){
            document.querySelector(".nyert").style.display = "block";
            document.querySelector(".eltunteto").style.display = "none";
            kinyertuz.innerHTML = `${globaljatekos2} nyert! Szeretné újrakezdeni?`
        }
    }


    console.log(`Játékos választás: ${elem}, gép választása: ${gepvalasztas}`)
    console.log(`Játékospontok: ${jatekospontok}, Géppontok: ${geppontok}`)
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