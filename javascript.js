const celda = document.createElement("div");

const panelPrincipal = document.querySelector("#panel");

const btnConfig = document.querySelector("#btn-config");
const btnClear = document.querySelector("#btn-clear");

let numBaseCeldas = 16;

panelPrincipal.setAttribute("style", `width:${(numBaseCeldas*20)+2}px`);

let nCellsX = "";
let nCellsY = "";
for(let x=0;x<numBaseCeldas**2;x++){
    nCellsX += '<div class="cuad"></div>';
    
    
}

panelPrincipal.innerHTML = nCellsX;


