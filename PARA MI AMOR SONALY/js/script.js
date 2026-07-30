function mostrarMensaje(){

alert("Preparé algo especial para ti ❤️");

}



function abrirCarta(){

let carta = document.querySelector(".sobre");


carta.classList.toggle("abierto");


}
function crearCorazon(){

let corazon=document.createElement("div");

corazon.className="corazon";

corazon.innerHTML="❤️";


corazon.style.left=Math.random()*100+"vw";

corazon.style.animationDuration=
(Math.random()*3+2)+"s";


document
.getElementById("corazones")
.appendChild(corazon);



setTimeout(()=>{

corazon.remove();

},5000);


}


setInterval(crearCorazon,300);
function actualizarTiempo(){


let inicio = new Date("2026-07-19T00:00:00");


let ahora = new Date();


let diferencia = ahora - inicio;



let dias = Math.floor(
diferencia/(1000*60*60*24)
);



let horas = Math.floor(
(diferencia/(1000*60*60))%24
);



let minutos = Math.floor(
(diferencia/(1000*60))%60
);



let segundos = Math.floor(
(diferencia/1000)%60
);



document.getElementById("dias").innerHTML=dias;

document.getElementById("horas").innerHTML=horas;

document.getElementById("minutos").innerHTML=minutos;

document.getElementById("segundos").innerHTML=segundos;


}


setInterval(actualizarTiempo,1000);

actualizarTiempo();
function abrirRegalo(){


let regalo=document.getElementById("regalo");


regalo.classList.toggle("mostrar");


}