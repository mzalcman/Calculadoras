let numeros = ["",""]
let clave = 1
let tipoOperacion = null
let guardarUltimoResultado = false;
let M = null
let operacionRealizada = 0

function actualizarDisplay() {
  let simbolo = "";
  if (tipoOperacion === "Suma") simbolo = "+";
  if (tipoOperacion === "Resta") simbolo = "-";
  if (tipoOperacion === "Multiplicacion") simbolo = "*";
  if (tipoOperacion === "Division") simbolo = "/";

  let texto = numeros[0] + " " + simbolo + " " + numeros[1];
  
  if (texto === "") {
    texto = "0";
  }

  document.getElementById("display").textContent = texto;
}
function Ingresar(valor) {
  if(clave == 1)
  {
    numeros[0] += valor
  } else {
    numeros[1] += valor 
  }
  console.log(numeros)
  actualizarDisplay()
}

function IngresarTipoOperacion(operacion) {
  if (numeros[0] !== "" && tipoOperacion !== null && numeros[1] !== "") 
  {
    let resultado = Calcular(false)
    numeros[0] = resultado.toString()
    numeros[1] = ""                   
  }

  if (operacion == "+") tipoOperacion = "Suma"
  if (operacion == "-") tipoOperacion = "Resta"
  if (operacion == "*") tipoOperacion = "Multiplicacion"
  if (operacion == "/") tipoOperacion = "Division"

  clave = 238; 
  actualizarDisplay()
}

function Calcular(final) {
  let resultado

  if (tipoOperacion !== null && numeros[0] !== "" && numeros[1] !== "") {
    switch (tipoOperacion) {
      case "Suma":
        resultado = parseInt(numeros[0]) + parseInt(numeros[1])
        break;
      case "Resta":
        resultado = parseInt(numeros[0]) - parseInt(numeros[1])
        break;
      case "Multiplicacion":
        resultado = parseInt(numeros[0]) * parseInt(numeros[1])
        break;
      case "Division":
        resultado = parseInt(numeros[0]) / parseInt(numeros[1])
        break;
    }

    document.getElementById("display").innerText = resultado;

    if (final) { tipoOperacion = null }
    numeros[0] = resultado.toString()
    numeros[1] = ""
    clave = 238
  }

  return resultado
}
function BorrarUltimoDigito()
{
  if(clave === 1)
  {
    numeros[0] = numeros[0].slice(0, -1);
  }
  else if (clave === 238)
  {
    if(numeros[1] !== "")
    {
      numeros[1] = numeros[1].slice(0, -1);
    }
    else
    {
      tipoOperacion = null
      clave = 1
    }
  }
  actualizarDisplay();

}
function CambiarElGuardarUltimoResultado() {
  
  if (document.getElementById("display").textContent !== "") 
  {
    M = document.getElementById("display").textContent
    guardarUltimoResultado = true
  }
}
function UsarMemoria() {
  if (M !== null) 
  {
    if (clave === 1) 
    {
      numeros[0] = M
    } else if (clave === 238) 
    {
      numeros[1] = M;
    }
    actualizarDisplay();
  }
}

function Reiniciar(){
  numeros = ["",""]
  clave = 1
  operacionRealizada = 0
  tipoOperacion = null
  actualizarDisplay();
}
    



