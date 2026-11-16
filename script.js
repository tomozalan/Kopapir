let jatekospontok = 0
let geppontok = 0

let jatekos1 = ""
let jatekos2 = ""

const { captureOwnerStack } = require("react")

function ellenorzes(){
    const nameid = document.getElementById("name")
    const emailid = document.getElementById("email")


    let namearray = []
    for(let i = 0; i < nameid.length; i++)
    {
        namearray[i] = nameid[i]
    }
    if(namearray.length > 8 || namearray.length < 20)
        {
        alert("sikeres!")
        console.log(namearray.length)
        }
        else
        {
        alert("A megadott név nem 8 és 20 karakter között van!")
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

    let eredmeny
    if(elem == "ko")
    {
        if(gepvalasztas == "ko")
        {
            eredmeny = "Döntetlen!"
        }
        else if(gepvalasztas == "papir")
        {
            eredmeny = "Gép nyert!"
        }
        else
        {
            eredmeny = "Játékos nyert!"
        }
    }
    else if(elem == "papir")
    {
        if(gepvalasztas == "papir")
        {
            eredmeny = "Döntetlen!"
        }
        else if(gepvalasztas == "ollo")
        {
            eredmeny = "Gép nyert!"
        }
        else
        {
            eredmeny = "Játékos nyert!"
        }
    }
    else
    {
        if(gepvalasztas == "ollo")
        {
            eredmeny = "Döntetlen!"
        }
        else if(gepvalasztas == "ko")
        {
            eredmeny = "Gép nyert!"
        }
        else
        {
            eredmeny = "Játékos nyert!"
        }
    }

    if (eredmeny == "Játékos nyert!"){
        jatekospontok++
        tepontid.innerHTML = jatekospontok
    }
    else if(eredmeny == "Gép nyert!"){
        geppontok++
        geppontid.innerHTML= geppontok
    }
    console.log(`Játékos választás: ${elem}, gép választása: ${gepvalasztas}`)
    console.log(`Játékospontok: ${jatekospontok}, Géppontok: ${geppontok}`)
}