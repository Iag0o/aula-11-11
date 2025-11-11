// criamos varíaves para armazenar o valor que digitarmos no formulário
let email = document.querySelector("#exampleInputEmail1").textContent
let senha = document.querySelector("#exampleInputPassword1").tectContent
let login = document.querySelector("#login")

// banco de dados fakes
let emailBanco = "fulanodetal@gmail.com"
let senhaBanco = "iago1234"
login.addEventListener("click",(e)=>{
    

    e.preventDefault();

    if(email.value === emailBanco && senha.value === senhaBanco)
{
    alert("acesso permitido")
}else{
    console.log(email.value.senha.value)
    alert("acesso negado")
}

})