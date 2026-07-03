const click = document.getElementById("clicks");
const aumentar = document.getElementById("Aumentar");
const disminuir = document.getElementById("Disminuir");
const reset = document.getElementById("Reset");
let contador = 0;

aumentar.addEventListener("click", () => {
    click.textContent = ++contador;
})
disminuir.addEventListener("click", () => {
    click.textContent = --contador;
})
reset.addEventListener("click", () => {
    contador = 0;
    click.textContent = contador;

});
