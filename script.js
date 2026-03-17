let segundos = 0
let timerInterval = null
let questoes = []

function iniciarCronometro(){

segundos = 0

clearInterval(timerInterval)

document.getElementById("timerBox").style.display = "flex"

timerInterval = setInterval(()=>{

segundos++

const m = String(Math.floor(segundos/60)).padStart(2,"0")
const s = String(segundos%60).padStart(2,"0")

document.getElementById("timer").textContent = `${m}:${s}`

},1000)

}

function iniciarArea(area){

iniciarCronometro()

document.getElementById("menuAreas").style.display = "none"

const container = document.getElementById("questoesContainer")

container.innerHTML = "<p>Carregando questões do ENEM...</p>"

fetch("https://api.enem.dev/v1/exams/2023/questions")

.then(res => res.json())

.then(data => {

questoes = data.questions

let html = ""

questoes.slice(0,10).forEach(q=>{

html += `

<div class="q-card">

<div class="q-text">

<b>Questão ${q.index}</b><br><br>

${q.context}

</div>

${q.alternatives.map(alt=>`

<div class="opt-label"
onclick="verificarResposta(this,'${alt.letter}','${q.correctAlternative}')">

<b>${alt.letter})</b> ${alt.text}

</div>

`).join("")}

</div>

`

})

container.innerHTML = html

})

}

function verificarResposta(element, letra, correta){

const opcoes = element.parentElement.querySelectorAll(".opt-label")

opcoes.forEach(o=>o.style.background="")

if(letra === correta){

element.style.background="#c8f7c5"

}else{

element.style.background="#f7c5c5"

opcoes.forEach(o=>{

if(o.innerHTML.includes(correta+")"))
o.style.background="#c8f7c5"

})

}

}

function iniciarRedacao(){

iniciarCronometro()

document.getElementById("menuAreas").style.display = "none"

document.getElementById("questoesContainer").innerHTML = `

<div style="max-width:800px;margin:auto;padding:30px">

<h2>Redação ENEM</h2>

<p><b>Tema:</b> Desafios da educação no Brasil</p>

<textarea style="width:100%;height:300px"></textarea>

</div>

`

}