
/* ============================================
   SUSTENTA VELHO CHICO
   MAPA INTERATIVO DE PONTOS DE COLETA
============================================ */

/*
  CADASTRO DOS PONTOS

  Todos os registros abaixo são DEMONSTRATIVOS.
  Substitua pelas informações verificadas antes
  de publicar o site.
*/

const pontos = [
  {
    id: 1,
    nome: "Bia Reciclagem",
    cidade: "Petrolina",
    bairro: "João de Deus",
    lat: -9.360300640192358,
    lng: -40.53302771719454,
    tipos: ["PET", "Inox", "Ferro", "Cobre", "Alumínio", "Plástico", "Metal", "Baterias"],
    endereco: "Rua Seis, 14 - João de Deus, Petrolina - PE, 56316-080",
    horario: "Não informado",
    telefone: "(87) 98830-1124",
    observacoes: "Distância informada do IF Sertão: 840 m.",
    verificado: false
  },
  {
    id: 2,
    nome: "V.V Reciclagem",
    cidade: "Petrolina",
    bairro: "Pedro Raimundo",
    lat: -9.376269919174623,
    lng: -40.52685337301521,
    tipos: ["Alumínio", "Cobre", "Metal", "Ferro", "Garrafas", "Sacolas", "Papelão"],
    endereco: "Rua 13, 30 - Pedro Raimundo, Petrolina - PE, 56318-140",
    horario: "Não informado",
    telefone: "(87) 98852-6236",
    observacoes: "Distância informada do IF Sertão: 2,13 km. Instagram: @v.v_reciclagem1.",
    verificado: false
  },
  {
    id: 3,
    nome: "Recicle & Cia",
    cidade: "Petrolina",
    bairro: "Antônio Cassimiro",
    lat: -9.365875654787372,
    lng: -40.51489327116414,
    tipos: ["Ferro", "Aço", "Alumínio", "Cobre", "Inox", "Latão", "Metais", "Cabos elétricos"],
    endereco: "Av. Fernando Farias, 1200 - Antônio Cassimiro, Petrolina - PE, 56321-630",
    horario: "Segunda a sexta: 07:30 às 12:00 e 13:00 às 17:30",
    telefone: "(87) 3861-2116",
    observacoes: "Distância informada do IF Sertão: 2,80 km. Voltada principalmente a construtoras. Trabalha com estruturas metálicas, vergalhões, chaparias, perfis, tubulações, esquadrias e sucatas.",
    verificado: false
  },
  {
    id: 4,
    nome: "Reciclagem Mandacaru",
    cidade: "Petrolina",
    bairro: "Antônio Cassimiro",
    lat: -9.361534721801428,
    lng: -40.508854528874856,
    tipos: ["Papel", "Papelão", "Bronze", "Ferro", "Cobre", "Plástico", "Alumínio", "PET", "Baterias", "Móveis"],
    endereco: "Rua Nossa Senhora Auxiliadora - Antônio Cassimiro, Petrolina - PE, 56321-250",
    horario: "Segunda a sexta: 07:30 às 12:00 e 14:00 às 17:30. Sábado: 07:30 às 11:30",
    telefone: "(87) 98817-8446 / (87) 9907-6042",
    observacoes: "Distância informada do IF Sertão: 3,45 km. Recebe também cadeiras e caixas, conforme informações fornecidas.",
    verificado: false
  },
  {
    id: 5,
    nome: "Coleta de Óleo Usado",
    cidade: "Petrolina",
    bairro: "São Gonçalo",
    lat: -9.384742006723947,
    lng: -40.54766090003854,
    tipos: ["Óleo usado"],
    endereco: "Rua Sete, 51 - São Gonçalo, Petrolina - PE, 56312-070",
    horario: "Segunda a sexta: 06:30 às 12:00. Sábado e domingo: 08:00 às 19:00",
    telefone: "Não informado",
    observacoes: "Distância informada do IF Sertão: 2,65 km. Confirmar o tipo de óleo recebido antes da entrega.",
    verificado: false
  },
  {
    id: 6,
    nome: "Galego Entulho",
    cidade: "Petrolina",
    bairro: "Não informado",
    lat: -9.368903571404793,
    lng: -40.51410215585104,
    tipos: ["Entulho"],
    endereco: "Não informado",
    horario: "Não informado",
    telefone: "Não informado",
    observacoes: "Distância informada do IF Sertão: 2,94 km. Confirmar endereço, materiais aceitos e condições para recebimento de resíduos.",
    verificado: false
  },
  {
    id: 7,
    nome: "PMS Reciclagem",
    cidade: "Petrolina",
    bairro: "Jardim Amazonas",
    lat: -9.376087032048261,
    lng: -40.535999898176065,
    tipos: ["Ferro", "Alumínio", "Plástico", "Cobre", "Metais"],
    endereco: "Rua do Algodão - Jardim Amazonas, Petrolina - PE, 56300-000",
    horario: "Segunda a sexta: 07:00 às 12:00 e 14:00 às 17:00. Sábado: 07:00 às 12:00",
    telefone: "(87) 99929-0902",
    observacoes: "Distância informada do IF Sertão: 1,63 km. Trabalha com ferro-velho e outros metais.",
    verificado: false
  },
  {
    id: 8,
    nome: "Recicle & Ferro",
    cidade: "Petrolina",
    bairro: "Pedra Linda",
    lat: -9.351297033686048,
    lng: -40.517687528870255,
    tipos: ["Garrafas plásticas", "Latas de metal"],
    endereco: "Rua Canto do Sabiá, 10 - Pedra Linda, Petrolina - PE, 56317-110",
    horario: "Segunda a sexta: 07:00 às 12:00 e 14:00 às 17:00. Sábado: 08:00 às 13:00",
    telefone: "(87) 98876-0217",
    observacoes: "Distância informada do IF Sertão: 2,76 km.",
    verificado: false
  },
  {
    id: 9,
    nome: "Centro de Triagem de Coleta Seletiva - Prefeitura Municipal de Petrolina",
    cidade: "Petrolina",
    bairro: "Vila Marcela",
    lat: -9.362188166062527,
    lng: -40.47848500004072,
    tipos: ["Papel", "Papelão", "Plástico", "Metais", "Vidro"],
    endereco: "Av. Um, 221 - Vila Marcela, Petrolina - PE, 56320-755",
    horario: "Não informado",
    telefone: "Não informado",
    observacoes: "Realiza triagem, separação e encaminhamento de materiais recicláveis. Confirmar se recebe resíduos diretamente da população.",
    verificado: false
  },
  {
    id: 10,
    nome: "Descarte Consciente - Lixo Eletrônico",
    cidade: "Petrolina",
    bairro: "Centro",
    lat: -9.397643518373563,
    lng: -40.50402311352526,
    tipos: ["Eletrônicos", "Computadores", "Celulares", "Cabos", "Carregadores", "Acessórios eletrônicos"],
    endereco: "Rua Ascendino Costa, 139 - Centro, Petrolina - PE, 56304-590",
    horario: "Cadastrado como 24 horas, todos os dias. Confirmar previamente.",
    telefone: "(81) 99768-5278",
    observacoes: "Especializado em resíduos eletroeletrônicos. Confirmar os materiais aceitos e o horário de atendimento.",
    verificado: false
  },
  {
    id: 11,
    nome: "Reciclagem & Cia",
    cidade: "Petrolina",
    bairro: "Dom Avelar",
    lat: -9.359028793633215,
    lng: -40.494890144222154,
    tipos: ["Sucatas", "Metais", "Recicláveis"],
    endereco: "Rua da Bauxita, 320 - Dom Avelar, Petrolina - PE, 56322-620",
    horario: "Segunda a sexta: 07:00 às 17:00. Sábado: 07:00 às 12:00",
    telefone: "(87) 98812-7420",
    observacoes: "Recebe principalmente sucatas metálicas. Confirmar outros materiais aceitos. Não confundir com Recicle & Cia da Av. Fernando Farias.",
    verificado: false
  },
  {
    id: 12,
    nome: "CTR Petrolina - Central de Tratamento de Resíduos",
    cidade: "Petrolina",
    bairro: "Antônio Cassimiro",
    lat: -9.368418685380687,
    lng: -40.501471769340185,
    tipos: ["Papel", "Papelão", "Plástico", "Vidro", "Espelhos", "Metais", "Isopor", "Madeira", "Resíduos vegetais", "Pneus", "Óleo de cozinha", "Móveis", "Colchões"],
    endereco: "Avenida da Redenção, s/n - Antônio Cassimiro, Petrolina - PE, 56321-440",
    horario: "Segunda a sexta: 08:00 às 18:00. Confirmar previamente.",
    telefone: "(87) 3864-5994",
    observacoes: "Consta no Mapa Abrecon com limite informado de 1 m³. Confirmar os materiais efetivamente recebidos, a possibilidade de entrega pela população e as condições de descarte.",
    verificado: false
  }
];

/* CONFIGURAÇÃO DO MAPA */

const map = L.map("map").setView([-9.403, -40.505], 12);

L.tileLayer(
  "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  }
).addTo(map);

const markers = L.layerGroup().addTo(map);

const legend = document.getElementById("legend");
const buscarInput = document.getElementById("buscar-ponto");
const cidadeSelect = document.getElementById("filtro-cidade");
const contador = document.getElementById("contador-pontos");
const statusEl = document.getElementById("map-status");

let filtroAtual = "Todos";
let localizacaoUsuario = null;
let marcadorUsuario = null;

const marcadoresPorId = new Map();

/* SEGURANÇA PARA TEXTOS HTML */

function escaparHTML(valor) {
  return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[caractere]);
}

/* NORMALIZAÇÃO DA BUSCA */

function normalizar(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/* DISTÂNCIA EM LINHA RETA */

function calcularDistancia(lat1, lng1, lat2, lng2) {
  const R = 6371;

  const rad = graus => graus * Math.PI / 180;

  const dLat = rad(lat2 - lat1);
  const dLng = rad(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(lat1)) *
    Math.cos(rad(lat2)) *
    Math.sin(dLng / 2) ** 2;

  return 2 * R * Math.asin(Math.sqrt(a));
}

function distanciaPonto(ponto) {
  if (!localizacaoUsuario) return null;

  return calcularDistancia(
    localizacaoUsuario.lat,
    localizacaoUsuario.lng,
    ponto.lat,
    ponto.lng
  );
}

function formatarDistancia(distancia) {
  if (distancia === null) return "";

  if (distancia < 1) {
    return `${Math.round(distancia * 1000)} m`;
  }

  return `${distancia.toFixed(1).replace(".", ",")} km`;
}

/* URLS EXTERNAS */

function urlRota(ponto) {
  return "https://www.google.com/maps/dir/?api=1" +
    "&destination=" + encodeURIComponent(`${ponto.lat},${ponto.lng}`);
}

function urlTelefone(telefone) {
  return "tel:" + telefone.replace(/[^\d+]/g, "");
}

/* CATEGORIAS DOS FILTROS
   Os nomes em "tipos" continuam detalhados nos cartões e popups.
   Aqui apenas associamos cada material a uma categoria de busca.
   Materiais genéricos como "Recicláveis" não são classificados
   automaticamente em todas as categorias. */

const categoriasResiduos = {
  "Papel": ["Papel", "Papelão"],
  "Plástico": ["PET", "Plástico", "Garrafas plásticas", "Sacolas", "Isopor"],
  "Metal": ["Metal", "Metais", "Ferro", "Aço", "Cobre", "Alumínio", "Inox", "Latão", "Bronze", "Latas de metal", "Cabos elétricos", "Sucatas"],
  "Vidro": ["Vidro"],
  "Eletrônicos": ["Eletrônicos", "Computadores", "Celulares", "Cabos", "Carregadores", "Acessórios eletrônicos"],
  "Pilhas e baterias": ["Baterias"],
  "Óleos": ["Óleo usado", "Óleo de cozinha"],
  "Outros": ["Garrafas", "Entulho", "Móveis", "Espelhos", "Madeira", "Resíduos vegetais", "Pneus", "Colchões", "Recicláveis"]
};

function categoriasDoPonto(ponto) {
  const tipos = new Set(ponto.tipos.map(normalizar));

  return Object.entries(categoriasResiduos)
    .filter(([, materiais]) =>
      materiais.some(material =>
        tipos.has(normalizar(material))
      )
    )
    .map(([categoria]) => categoria);
}

/* CONFIGURAÇÃO DOS BOTÕES DE FILTRO */

function configurarBotoesFiltros() {
  const antigos = [...document.querySelectorAll(".filter-btn")];

  if (!antigos.length) {
    console.warn("Não foram encontrados botões .filter-btn no HTML.");
    return;
  }

  const primeiro = antigos[0];
  const categorias = ["Todos", ...Object.keys(categoriasResiduos)];

  categorias.forEach(categoria => {
    const botao = document.createElement("button");

    botao.type = "button";
    botao.className = "filter-btn";
    botao.dataset.filter = categoria;
    botao.textContent = categoria;

    botao.classList.toggle("active", categoria === filtroAtual);

    botao.setAttribute(
      "aria-pressed",
      String(categoria === filtroAtual)
    );

    primeiro.parentNode.insertBefore(botao, primeiro);
  });

  antigos.forEach(botao => botao.remove());
}

function atualizarBotoesFiltros() {
  document.querySelectorAll(".filter-btn").forEach(botao => {
    const ativo = botao.dataset.filter === filtroAtual;

    botao.classList.toggle("active", ativo);
    botao.setAttribute("aria-pressed", String(ativo));
  });
}

/* FILTRAGEM */

function filtrarPontos() {
  const busca = normalizar(buscarInput.value);
  const cidade = cidadeSelect.value;

  const resultado = pontos.filter(ponto => {
    const correspondeTipo =
      filtroAtual === "Todos" ||
      categoriasDoPonto(ponto).includes(filtroAtual);

    const correspondeCidade =
      cidade === "Todas" ||
      ponto.cidade === cidade;

    const textoPesquisavel = normalizar([
      ponto.nome,
      ponto.cidade,
      ponto.bairro,
      ponto.endereco,
      ...ponto.tipos,
      ...categoriasDoPonto(ponto)
    ].join(" "));

    const correspondeBusca = textoPesquisavel.includes(busca);

    return correspondeTipo &&
           correspondeCidade &&
           correspondeBusca;
  });

  if (localizacaoUsuario) {
    resultado.sort(
      (a, b) => distanciaPonto(a) - distanciaPonto(b)
    );
  }

  return resultado;
}

/* CONTEÚDO DO POPUP */

function montarPopup(ponto) {
  const distancia = distanciaPonto(ponto);

  const tipos = ponto.tipos
    .map(tipo => escaparHTML(tipo))
    .join(", ");

  return `
    <div class="custom-popup">
      <h3>${escaparHTML(ponto.nome)}</h3>

      <p>
        <strong>Localização:</strong><br>
        ${escaparHTML(ponto.endereco)}<br>
        ${escaparHTML(ponto.bairro || "")}
        ${escaparHTML(ponto.cidade)}
      </p>

      <p>
        <strong>Resíduos aceitos:</strong><br>
        ${tipos}
      </p>

      ${ponto.horario ? `
        <p>
          <strong>Funcionamento:</strong><br>
          ${escaparHTML(ponto.horario)}
        </p>
      ` : ""}

      ${ponto.telefone ? `
        <p>
          <strong>Contato:</strong><br>
          <a href="${urlTelefone(ponto.telefone)}">
            ${escaparHTML(ponto.telefone)}
          </a>
        </p>
      ` : ""}

      ${ponto.observacoes ? `
        <p>
          <strong>Informações:</strong><br>
          ${escaparHTML(ponto.observacoes)}
        </p>
      ` : ""}

      ${distancia !== null ? `
        <p>
          <strong>Distância aproximada:</strong>
          ${formatarDistancia(distancia)}
          em linha reta
        </p>
      ` : ""}

      <p class="verification-label">
        ${ponto.verificado
          ? "✓ Informações cadastradas como verificadas"
          : "⚠ Ponto demonstrativo ou não verificado"}
      </p>

      <a
        class="route-link"
        href="${urlRota(ponto)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        Como chegar
      </a>
    </div>
  `;
}

/* LISTA DE PONTOS */

function montarCartao(ponto) {
  const distancia = distanciaPonto(ponto);

  return `
    <article class="collection-card">
      <div class="collection-card-header">
        <h3>${escaparHTML(ponto.nome)}</h3>
        <span class="city-tag">
          ${escaparHTML(ponto.cidade)}
        </span>
      </div>

      <p>${escaparHTML(ponto.endereco)}</p>

      <p>
        <strong>Recebe:</strong>
        ${ponto.tipos.map(escaparHTML).join(", ")}
      </p>

      ${ponto.horario ? `
        <p>${escaparHTML(ponto.horario)}</p>
      ` : ""}

      ${distancia !== null ? `
        <p>
          ${formatarDistancia(distancia)}
          em linha reta
        </p>
      ` : ""}

      ${!ponto.verificado ? `
        <p class="unverified">
          ⚠ Local ainda não verificado
        </p>
      ` : ""}

      <div class="collection-actions">
        <button
          class="view-point-btn"
          data-id="${ponto.id}"
          type="button"
        >
          Ver no mapa
        </button>

        <a
          class="route-link"
          href="${urlRota(ponto)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Como chegar ↗
        </a>
      </div>
    </article>
  `;
}

/* ATUALIZAÇÃO DO MAPA */

function renderMap(ajustarVisao = false) {
  markers.clearLayers();
  marcadoresPorId.clear();

  const visiveis = filtrarPontos();
  const coordenadas = [];

  visiveis.forEach(ponto => {
    const marker = L.marker([ponto.lat, ponto.lng])
      .addTo(markers);

    marker.bindPopup(montarPopup(ponto), {
      maxWidth: 320
    });

    marcadoresPorId.set(ponto.id, marker);

    coordenadas.push([ponto.lat, ponto.lng]);
  });

  contador.textContent =
    `${visiveis.length} ponto(s) encontrado(s)`;

  legend.innerHTML = visiveis.length
    ? visiveis.map(montarCartao).join("")
    : `
      <div class="empty-results">
        <p>Nenhum ponto encontrado.</p>
        <p>Tente outro termo ou altere os filtros.</p>
      </div>
    `;

  if (ajustarVisao) {
    if (coordenadas.length === 1) {
      map.setView(coordenadas[0], 15);
    } else if (coordenadas.length > 1) {
      map.fitBounds(coordenadas, {
        padding: [40, 40],
        maxZoom: 15
      });
    }
  }
}

/* FILTRO POR CATEGORIA */

configurarBotoesFiltros();

document.addEventListener("click", evento => {
  const btn = evento.target.closest(".filter-btn");

  if (!btn) return;

  filtroAtual = btn.dataset.filter;

  atualizarBotoesFiltros();
  renderMap(true);
});

/* BUSCA POR TEXTO */

buscarInput.addEventListener("input", () => {
  renderMap(true);
});

/* FILTRO POR CIDADE */

cidadeSelect.addEventListener("change", () => {
  renderMap(true);
});

/* LIMPAR FILTROS */

document.getElementById("limpar-filtros")
  .addEventListener("click", () => {
    buscarInput.value = "";
    cidadeSelect.value = "Todas";
    filtroAtual = "Todos";

    atualizarBotoesFiltros();

    renderMap(true);
    statusEl.textContent = "";
  });

/* VER PONTO NO MAPA */

legend.addEventListener("click", evento => {
  const botao = evento.target.closest(".view-point-btn");

  if (!botao) return;

  const id = Number(botao.dataset.id);
  const ponto = pontos.find(p => p.id === id);
  const marker = marcadoresPorId.get(id);

  if (!ponto || !marker) return;

  map.setView([ponto.lat, ponto.lng], 16);

  map.once("moveend", () => marker.openPopup());

  marker.openPopup();

  document.getElementById("map").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});

/* LOCALIZAÇÃO DO USUÁRIO */

document.getElementById("minha-localizacao")
  .addEventListener("click", () => {

    if (!navigator.geolocation) {
      statusEl.textContent =
        "Seu navegador não permite obter a localização.";
      return;
    }

    statusEl.textContent = "Obtendo sua localização...";

    navigator.geolocation.getCurrentPosition(
      posicao => {
        localizacaoUsuario = {
          lat: posicao.coords.latitude,
          lng: posicao.coords.longitude
        };

        if (marcadorUsuario) {
          map.removeLayer(marcadorUsuario);
        }

        marcadorUsuario = L.circleMarker(
          [localizacaoUsuario.lat, localizacaoUsuario.lng],
          {
            radius: 9,
            color: "#ffffff",
            weight: 3,
            fillColor: "#2478e5",
            fillOpacity: 1
          }
        ).addTo(map);

        marcadorUsuario.bindPopup("Você está aqui");

        renderMap(true);

        const visiveis = filtrarPontos();

        if (visiveis.length) {
          const maisProximo = visiveis[0];

          statusEl.textContent =
            `Ponto cadastrado mais próximo: ` +
            `${maisProximo.nome}, a ` +
            `${formatarDistancia(distanciaPonto(maisProximo))} ` +
            `em linha reta.`;
        } else {
          statusEl.textContent =
            "Localização obtida, mas nenhum ponto corresponde aos filtros.";
        }
      },

      erro => {
        statusEl.textContent =
          erro.code === 1
            ? "Permissão de localização negada."
            : "Não foi possível obter sua localização.";
      },

      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 60000
      }
    );
  });

/* INICIALIZAÇÃO */

renderMap(true);
