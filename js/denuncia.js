const form = document.getElementById("denunciaForm");
const mensagem = document.getElementById("denunciaMensagem");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const dados = Object.fromEntries(new FormData(form).entries());
    const denuncias = JSON.parse(localStorage.getItem("svc_denuncias") || "[]");
    denuncias.push({
      ...dados,
      id: Date.now(),
      data: new Date().toLocaleString("pt-BR"),
      status: "Recebida"
    });
    localStorage.setItem("svc_denuncias", JSON.stringify(denuncias));
    mensagem.textContent = "Denúncia enviada com sucesso! Obrigado por ajudar a cuidar da região.";
    mensagem.className = "form-message success";
    form.reset();
  });
}