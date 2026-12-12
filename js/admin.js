const containerAdmin = document.getElementById("denunciasAdmin");
const denuncias = JSON.parse(localStorage.getItem("svc_denuncias") || "[]");

if (!denuncias.length) {
  containerAdmin.innerHTML = "<p>Nenhuma denúncia foi registrada neste navegador ainda.</p>";
} else {
  containerAdmin.innerHTML = denuncias.slice().reverse().map(d => `
    <div class="complaint">
      <strong>${d.tipo}</strong> · ${d.cidade} / ${d.regiao}
      <span class="status">${d.status}</span>
      <p>${d.descricao}</p>
      <small>${d.nome} · ${d.email} · ${d.data}</small>
    </div>`).join("");
}