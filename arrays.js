
//1:1 Arrays Básicos & Operações de Fila

const filaAtendimento = ["Mariana", "Felipe", "Larrisa"];
filaAtendimento.push("Rodrigo");

const atenda = filaAtendimento.shift();

console.log(filaAtendimento.includes("Mariana"));
console.log(filaAtendimento.includes("Felipe","Larrisa","Rodrigo"));



//1:2


const tarefas =["Lavar Louça", "Estudar JS"];
tarefas.unshift("Responder e-mails urgentes");
tarefas.pop();

console.log(tarefas.length);

//1:3

const listaVip = ["Beatriz","Cait","Lucia"]

console.log(listaVip.includes("Beatriz"));
console.log(listaVip.includes("Lucas"));



//2.1

const email =["123@gmail.com","456@gmail.com","789@gmail.com"];
email.forEach((enderecoEmail,index) => {
    console.log(`Enviar comunicado ${index +1}: ${enderecoEmail}`)
});

//2:2

const salario =[2200,3100,1850,4500];
const salarioAumento= salario.map(preco => preco * 1.10);

console.log(salarioAumento)

//2.3

const crachas = ["carlos","ana","pedro"]
const crachasCaixaAlta = crachas.map((cracha) => cracha.toUpperCase())

console.log(crachasCaixaAlta)



//3.1

const notas = [5.5, 8.0,,4.0,9.5, 6.5, 7.0];
const aprovados = notas.filter(n => n >= 7.0 );

console.log (aprovados)


//3.2

const adm =["estudante","monitor","coordenador","professor"];
const cargo = adm.find((adm) => adm.length> 9 )

console.log(cargo)


//3.3 

const inventario = ["Monitor","Teclado", "Mouse Gamer", "Haedset"]
const inventarioPosicao = inventario.findIndex (i => i ==="Mouse Gamer")

console.log (inventarioPosicao)