function verificarResposta1(resposta) {
  const resultado = document.getElementById("resultado");

  if (resposta === "golpe") {
    resultado1.className = "resultado correto";
    resultado1.innerHTML =
      "✅ Correto! Esta mensagem é um golpe de phishing. Ela usa urgência, remetente suspeito e link falso para tentar roubar dados.";
  } else {
    resultado1.className = "resultado errado";
    resultado1.innerHTML =
      "❌ Atenção! Essa mensagem não é confiável. Ela apresenta sinais clássicos de golpe, como domínio suspeito, pressão psicológica e pedido de confirmação de dados.";
  }
}


function verificarResposta2(resposta) {
  const resultado = document.getElementById("resultado2");

  if (resposta === "golpe") {
    
    resultado2.className = "resultado correto";
    resultado2.innerHTML =
      "✅ Correto! Esta mensagem é confíavel pois apresenta remetente legítimo, dados precisos e ausência de coação";
  } else {
    resultado2.className = "resultado errado";
    resultado2.innerHTML =
      "❌ Atenção! Essa mensagem é confiavel. Ela NÃO apresenta sinais de golpe, como domínio suspeito, pressão psicológica e pedido de confirmação de dados.";
  }
}



const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {
  menu.classList.toggle("active");
});