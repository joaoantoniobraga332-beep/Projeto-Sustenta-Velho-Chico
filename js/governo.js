const campanhaBtn = document.getElementById("campanhaBtn");
const governoMensagem = document.getElementById("governoMensagem");

if (campanhaBtn) {
  campanhaBtn.addEventListener("click", () => {
    governoMensagem.textContent = "Protótipo: aqui poderá abrir futuramente um formulário para cadastrar campanhas.";
    governoMensagem.style.display = "block";
    setTimeout(() => governoMensagem.style.display = "none", 4000);
  });
}