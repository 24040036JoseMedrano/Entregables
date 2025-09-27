
const visor = document.getElementById('visor');

function mostrarBienvenida() {
  visor.removeAttribute("src");
  visor.srcdoc = `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          html,body{height:100%;margin:0}
          body{
            display:flex;
            align-items:center;
            justify-content:center;
            font-family: Arial, sans-serif;
            background: linear-gradient(to right,#ff7e5f,#feb47b);
            color:#fff;
            font-size:28px;
            font-weight:700;
            text-shadow: 2px 2px 5px rgba(0,0,0,0.4);
          }
        </style>
      </head>
      <body>Bienvenido al portal de programas</body>
    </html>`;
}

function cargar(pagina) {
  visor.removeAttribute("srcdoc"); 
  visor.src = pagina; 
}

function inicio() {
  mostrarBienvenida();
}

// Exponer las funciones globalmente (para los botones inline)
window.cargar = cargar;
window.inicio = inicio;

// Mostrar bienvenida al iniciar
document.addEventListener('DOMContentLoaded', mostrarBienvenida);
