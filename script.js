let ism = prompt("ism kiritinng")
let familiya = prompt("familiya kiritinng")
let yosh = prompt("yosh kiritinng")
let kattaKichik = prompt(`ismingizni katta yoki kichigligini kiritinng
1) Katta
2) Kichik`)

if(kattaKichik == "1"){
   ism = ism.toUpperCase()
   familiya = familiya.toUpperCase()
}
else if(kattaKichik == "2"){
    ism = ism.toLowerCase()
    familiya = familiya.toLowerCase()
}else{
    alert("siz notog'ri son kiritdingiz")
    let kattaKichik = prompt(`ismingizni katta yoki kichigligini kiritinng
1) Katta
2) Kichik`)
if(kattaKichik == "1"){
   ism = ism.toUpperCase()
   familiya = familiya.toUpperCase()
}
else if(kattaKichik == "2"){
    ism = ism.toLowerCase()
    familiya = familiya.toLowerCase()
}
}

let div = document.createElement("div")
div.style.backgroundColor = "black"
div.style.color = "white"
div.style.borderRadius = "15px"
div.style.width = "500px"
div.style.height = "200px"
div.style.paddingLeft = "20px"
div.style.paddingTop = "10px"


let ismUchun = document.createElement("h2")
ismUchun.innerHTML = (`1.Ism: ${ism}`)
div.appendChild(ismUchun)

let familiyaUchun = document.createElement("h2")
familiyaUchun.innerHTML = (`2.Familiya: ${familiya}`)
div.appendChild(familiyaUchun)

let yoshUchun = document.createElement("h2")
yoshUchun.innerHTML = (`3.Yosh: ${yosh}`)
div.appendChild(yoshUchun)

let body = document.body
body.appendChild(div)
