let jatekospontok = 0
let geppontok = 0


function ellenorzes(){
   
    const nameid = document.getElementById("name").value
    const emailid = document.getElementById("email").value

    const jatekos1 = document.getElementById("username1").value
    const jatekos2 = document.getElementById("username2").value

    const jatek1kiiras = document.getElementById("jatek1name")
    const jatek2kiiras = document.getElementById("jatek2name")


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

    if(namearray.length > 8 && namearray.length < 20)
    {
        if(pontvan == true && kukacvan == true && pontvoltkesobb == true)
        {
            console.log("siker")
            console.log(jatekos1, jatekos2)
            jatek1kiiras.innerHTML = jatekos1
            jatek2kiiras.innerHTML = jatekos2
        }
        else
        {
            alert("A megadott email nem megfelelő formátumú!")
            console.log(kukacvan)
            console.log(pontvan)
            console.log(pontvoltkesobb)
        }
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