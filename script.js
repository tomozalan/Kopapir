let jatekospontok = 0
let geppontok = 0

let globaljatekos1 = "";
let globaljatekos2 = "";

const hibauz = document.getElementById("hibap")
const kinyertuz = document.getElementById("kinyert")

function ellenorzes(){
   
    const nameid = document.getElementById("name").value
    const emailid = document.getElementById("email").value

    const jatekos1 = document.getElementById("username1").value
    const jatekos2 = document.getElementById("username2").value

    let namearray = []
    let emailarray = []
    for(let i = 0; i < nameid.length; i++)
    {
        namearray.push(nameid[i])
    }
    let kukacvan = false
    let pontvan = false
    let pontvoltkesobb = false
    
    for(let i = 0; i < emailid.length; i++)
    {
        emailarray.push(emailid[i])
    }    

    for(let i = 0; i < emailarray.length; i++)
    {
        if(emailarray[i] == "@")
        {
            kukacvan = true
            pontvoltkesobb = false
        }
        if(emailarray[i] == ".")
        {
            pontvan = true
            pontvoltkesobb = true
        }
    }

 if (namearray.length > 6 && namearray.length < 20) {
    if (pontvan == true && kukacvan == true && pontvoltkesobb == true) {

        hibauz.innerHTML = `Sikeres bejelentkezés! A te neved: ${jatekos1}, a gép neve ${jatekos2}`;

        document.getElementById("jatek1name").innerHTML = jatekos1;
        document.getElementById("jatek2name").innerHTML = jatekos2;

        document.getElementById("urlapid").style.display = "none";
        document.querySelector(".oldal").style.display = "block";

        globaljatekos1 = jatekos1;
        globaljatekos2 = jatekos2;

    } else {
        hibauz.innerHTML = "A megadott email nem megfelelő formátumú!";
    }
} else {
    hibauz.innerHTML = "A megadott név nem 8 és 20 karakter között van!";
}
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
            eredmeny = "Gép nyert!"
            kiiras.innerHTML = eredmeny;
        }
        else
        {
            eredmeny = "Játékos nyert!"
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
            eredmeny = "Gép nyert!"
            kiiras.innerHTML = eredmeny;
        }
        else
        {
            eredmeny = "Játékos nyert!"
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
            eredmeny = "Gép nyert!"
            kiiras.innerHTML = eredmeny;
        }
        else
        {
            eredmeny = "Játékos nyert!"
            kiiras.innerHTML = eredmeny;
        }
    }

    if (eredmeny == "Játékos nyert!"){
        jatekospontok++
        tepontid.innerHTML = jatekospontok
        if(jatekospontok == 10){
            document.querySelector(".nyert").style.display = "block";
            kinyertuz.innerHTML = `${globaljatekos1} nyert! Szeretné újrakezdeni?`
        }
    }
    else if(eredmeny == "Gép nyert!"){
        geppontok++
        geppontid.innerHTML= geppontok
        if(geppontok == 10){
            document.querySelector(".nyert").style.display = "block";
            kinyertuz.innerHTML = `${globaljatekos2} nyert! Szeretné újrakezdeni?`
        }
    }


    console.log(`Játékos választás: ${elem}, gép választása: ${gepvalasztas}`)
    console.log(`Játékospontok: ${jatekospontok}, Géppontok: ${geppontok}`)
}
function ujJatek() {
    document.querySelector(".nyert").style.display = "none";
    jatekospontok = 0;
    geppontok = 0;
    document.getElementById("teidpont").innerHTML = 0;
    document.getElementById("gepidpont").innerHTML = 0;
    document.getElementById("eredmeny").innerHTML = "Eredmény:";
    
}