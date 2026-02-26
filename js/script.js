/* 
Ciclos: son estructuras que permiten repetir un bloque de código varias veces hasta que se cumpla una condición.

Las partes del ciclo for son:
for(inicialización; condición; incremento)
*/

const generar=()=>{
    let texto = "menu";
   let Lista = document.getElementById("Lista");
   Lista.innerHTML = "";
        
        for(let i="menu"; i+menubar ; i){
            Lista.innerHTML += `<li>${numero} x ${i} = ${numero*i}`
        }


}