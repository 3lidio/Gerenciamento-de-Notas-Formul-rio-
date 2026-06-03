let alunos = JSON.parse(localStorage.getItem("alunos")) || [];
let editIndex = null;

mostrar();

document.getElementById("formAluno").addEventListener("submit", function(e){
e.preventDefault();

const aluno = {
curso:curso.value,
nome:nome.value,
numero:numero.value,
bi:bi.value,
disciplina:disciplina.value,
mac:Number(mac.value),
pp:Number(pp.value),
oe:Number(oe.value)
};

if(editIndex === null){
alunos.push(aluno);
}else{
alunos[editIndex] = aluno;
editIndex = null;
}

save();
mostrar();
this.reset();
});

function save(){
localStorage.setItem("alunos", JSON.stringify(alunos));
}

function mostrar(){
const tabela = document.getElementById("tabela");
tabela.innerHTML = "";

alunos.forEach((aluno,index)=>{

let media = (aluno.mac + aluno.pp + aluno.oe)/3;

let obs = media >= 10 ? "Apto" : media >= 8 ? "Recursos" : "N/apto";

tabela.innerHTML += `
<tr>
<td>${aluno.nome}</td>
<td>${aluno.curso}</td>
<td>${aluno.disciplina}</td>
<td>${media.toFixed(1)}</td>
<td>${obs}</td>
<td class="actions">
<button onclick="editar(${index})">Editar</button>
<button onclick="remover(${index})">Remover</button>
</td>
</tr>
`;
});
}

function remover(index){
alunos.splice(index,1);
save();
mostrar();
}

function editar(index){
let a = alunos[index];

nome.value = a.nome;
curso.value = a.curso;
numero.value = a.numero;
bi.value = a.bi;
disciplina.value = a.disciplina;
mac.value = a.mac;
pp.value = a.pp;
oe.value = a.oe;

editIndex = index;
}

function pesquisarAluno(){
let txt = document.getElementById("pesquisa").value.toLowerCase();

const filtrados = alunos.filter(a =>
a.nome.toLowerCase().includes(txt)
);

const tabela = document.getElementById("tabela");
tabela.innerHTML = "";

filtrados.forEach((aluno,index)=>{

let media = (aluno.mac + aluno.pp + aluno.oe)/3;

let obs = media >= 10 ? "Apto" : media >= 8 ? "Recursos" : "N/apto";

tabela.innerHTML += `
<tr>
<td>${aluno.nome}</td>
<td>${aluno.curso}</td>
<td>${aluno.disciplina}</td>
<td>${media.toFixed(1)}</td>
<td>${obs}</td>
<td>
<button onclick="remover(${index})">Remover</button>
</td>
</tr>
`;
});
}