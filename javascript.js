const celda = document.createElement("div");
const panelPrincipal = document.querySelector("#panel");
const btnConfig = document.querySelector("#btn-config");
const btnClear = document.querySelector("#btn-clear");


// Perdir por pantalla el numero de celdas
let numBaseCeldas = Number(prompt("Ingresa un numero entero"));
let nCells = "";


if(typeof numBaseCeldas !== "number" || numBaseCeldas === ""){
    numBaseCeldas = 16;
}

while(numBaseCeldas >100 || numBaseCeldas<=0 || numBaseCeldas%1 !== 0){
    
    numBaseCeldas = Number(prompt("Numero invalido, ingresa uno entre 1 y 100"));

}
    





panelPrincipal.setAttribute("style", `width:${(numBaseCeldas*20)+2}px`);



// Crear las n celdas 
for(let i=0;i<numBaseCeldas**2;i++){
    nCells += '<div class="cuad"></div>';
    
    
}

// Insertamos las celdas en el panel principal
panelPrincipal.innerHTML = nCells;

// Seleccionamos cada una de las celdas y asignamos los event handler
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
    });

})


btnConfig.addEventListener("click", ()=>{

    window.location.reload();

})