const celda = document.createElement("div");


const panelPrincipal = document.querySelector("#panel");

const btnConfig = document.querySelector("#btn-config");
const btnClear = document.querySelector("#btn-clear");

let value = prompt("Ingrese el tamaño de la cuadricula"); 

let numBaseCeldas = value;

if(typeof numBaseCeldas !== "number" ||numBaseCeldas === ""){
    numBaseCeldas = 16;
}
panelPrincipal.setAttribute("style", `width:${(numBaseCeldas*20)+2}px`);

let nCellsX = "";
let nCellsY = "";
for(let x=0;x<numBaseCeldas**2;x++){
    nCellsX += '<div class="cuad"></div>';
    
    
}

panelPrincipal.innerHTML = nCellsX;
const listaCeldas = document.querySelectorAll(".cuad");


let mouseIsDown = false;

listaCeldas.forEach((celda)=>{
    celda.addEventListener("mousedown", ()=>{mouseIsDown = true});
    celda.addEventListener("mouseup", ()=>{mouseIsDown = false});
    celda.addEventListener("mousemove", ()=>{
        if(mouseIsDown){
            celda.setAttribute("id", "cuadFilled");
        }
    });
})


btnClear.addEventListener("click", ()=>{
    listaCeldas.forEach((celda)=>{
        celda.removeAttribute("id", "cuadFilled");
})
})

btnConfig.addEventListener("click", ()=>{
    window.location.reload()


    
})