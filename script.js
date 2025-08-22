let chave = "ae545a826b7959be1e044c082adc9b5f";


function cliqueNoBotao(){
 let cidade = document.querySelector(".input-cidade").value
 console.log(cidade)

 //https:api.openweathermap.org/data/2.5/weather?q={city name}&lang={pt-br}&units=metric

 async function buscarCidade(cidade){
    let dados = await fetch (
        "https:api.openweathermap.org/data/2.5/weather?q=" +
        cidade +
        "&appid=" +
        chave +
        "&lang={pt-br}&units=metric")
        .then(res => res.json())

        console.log(dados);

 }
}

