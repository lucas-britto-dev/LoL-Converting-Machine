function iniciarPagina() {
gsap.from("#tela_index", {opacity:0, y:-100}, 0.2);
gsap.from("li", {opacity:100, x:0}, 0.5);
}
window.onload = iniciarPagina;



function converter_decimal() {
            let decimal = Number(ipt_decimal.value);

            decimal2.innerHTML = decimal.toString(8);
            decimal3.innerHTML = decimal.toString(16).toUpperCase();
            decimal4.innerHTML = decimal.toString(2);
        }

function converter_binario() {
            let binario = parseInt(ipt_binario.value, 2);

            binario2.innerHTML = binario.toString(8);
            binario3.innerHTML = binario.toString(16).toUpperCase();
            binario4.innerHTML = binario.toString(10);
        }

function converter_octal() {
            let octal = parseInt(ipt_octal.value, 8);

            octal2.innerHTML = octal.toString(10);
            octal3.innerHTML = octal.toString(16).toUpperCase();
            octal4.innerHTML = octal.toString(2);
        }

function converter_hex() {
            let hex = parseInt(ipt_hex.value, 16);

            hex2.innerHTML = hex.toString(8);
            hex3.innerHTML = hex.toString(10);
            hex4.innerHTML = hex.toString(2);
        }