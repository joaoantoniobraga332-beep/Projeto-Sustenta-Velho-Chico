const conteudos = [
  {
    categoria: "Documentários",
    titulo: "O lixo nosso de cada dia",
    descricao: "Biodiversidade, impactos ambientais e conservação.",
    link: "https://youtu.be/KWIEnztOXJU?si=tBSRsk8jlUuqot5R",
    imagem: "assets/LixoNossoDeCadaDia.jpg"
  },

  {
    categoria: "Documentários",
    titulo: "RevoLIXOnários",
    descricao: "Reflexões sobre um mundo de plástico",
    link: "https://youtu.be/HvJVlYqlj2o?si=dTQWyX2noGQgBlPR",
    imagem: "assets/Revolixionario.jpg"
  },

  {
    categoria: "Documentários",
    titulo: "Terra que Alimenta",
    descricao: "Uma jornada visual para pensar humanidade e natureza.",
    link: "https://youtu.be/-DcmHbmIq0Y?si=icuSOgzdA3j8Crvj",
    imagem: "assets/TerraQueAlimenta.jpg"
  },

  {
    categoria: "Documentários",
    titulo: "ECOVILAS BRASIL",
    descricao: "Caminhando para a Sustentabilidade do Ser",
    link: "https://youtu.be/5WdRf8jj4Ls?si=auZJ132MGfIbIQNs",
    imagem: "assets/EcoVilas.jpg"
  },

  {
    categoria: "Documentários",
    titulo: "Cultura do Desperdício",
    descricao: "Uma análise dos comportamentos mais cotidianos do ser humano",
    link: "https://youtu.be/EDBEDtGH-8k?si=m3n1SPHEUCxu2Adn",
    imagem: "assets/CulturaDesper.jpg"
  },

  {
    categoria: "Documentários",
    titulo: "Cowspiracy",
    descricao: "Uma análise do consumo de carne e vegetarianismo",
    link: "https://youtu.be/vfajr1UVMGk?si=hGLlg0aFJD9cPuVE",
    imagem: "assets/Cowspiracy.jpg"
  },
  {
    categoria: "Documentários",
    titulo: "As Recicláveis",
    descricao: "Atos recicláveis mais presentes no nosso dia a dia",
    link: "https://youtu.be/uczupUvTqDk?si=DDr1mZisGj_KSvel",
    imagem: "assets/as reciclaveis.jpg"
  },
  {
  categoria: "Documentários",
  titulo: "Economia Verde",
  descricao: "Uma reflexão sobre economia, desenvolvimento e sustentabilidade.",
  link: "https://youtu.be/1EWgQj2uoNM?si=DOmxmdMQgGR8DQoP",
  imagem: "assets/Economia verde.jpg"
},

{
  categoria: "Documentários",
  titulo: "A Lei da Água",
  descricao: "Um documentário sobre a importância da preservação da água e das florestas brasileiras.",
  link: "https://youtu.be/jgq_SXU1qzc?si=NgZZRdVvt9EC2s0X",
  imagem: "assets/leidaagua.jpg"
},

{
  categoria: "Documentários",
  titulo: "Clima de Risco",
  descricao: "Uma reflexão sobre as mudanças climáticas e seus impactos na sociedade e no meio ambiente.",
  link: "https://youtu.be/G0_mdo4w3WI?si=50K2Lj54NoJBk4_z",
  imagem: "assets/climaderisco.jpg"
},

  {
    categoria: "Filmes",
    titulo: "Wall-E",
    descricao: "Uma animação para conversar sobre consumo e resíduos.",
    link: "https://www.youtube.com/watch?v=asXu54U-Wmg",
    imagem: "assets/Wall.jpg"
  },

  {
    categoria: "Filmes",
    titulo: "Princesa Mononoke",
    descricao: "Conflitos entre desenvolvimento e natureza.",
    link: "https://odysee.com/@denionssantos:d/Princesa-Mononoke-%281997%29-_-Filme-completo%2C-dublado-e-em-Full-HD:d",
    imagem: "assets/Princesa.jpg"
  },

  {
    categoria: "Filmes",
    titulo: "O Menino que Descobriu o Vento",
    descricao: "Um exemplo de bravura diante das dificuldades climáticas",
    link: "https://youtube.com/playlist?list=PLYqcqhgcnKgkuSD4oaK7x_BJuiGnbXl5V&si=Ev7SXMM2it_1NwdY",
    imagem: "assets/Vento.jpg"
  },

  {
    categoria: "Filmes",
    titulo: "Turma da Mônica: Uma Aventura no Tempo",
    descricao: "Um filme que mostra a importância do equilíbrio ambiental",
    link: "https://www.youtube.com/watch?v=vUNWuC18KsM",
    imagem: "assets/Tempo.jpg"
  },

  {
    categoria: "Filmes",
    titulo: "Flow",
    descricao: "Um filme que mostra as consequências climáticas pros animais",
    link: "https://youtube.com/playlist?list=PLeCFHuRSAAqhj8sjunQs1srVlgUeYTlwD&si=s0aRnixPiX0eA5yq",
    imagem: "assets/Flow.jpg"
  },

  {
    categoria: "Filmes",
    titulo: "Saneamento Básico, o filme",
    descricao: "Uma comunidade denuncia as condições de saneamento!",
    link: "https://youtu.be/CuPjODnuQ7Y",
    imagem: "assets/saneamentofilme.png"
  },

  {
    categoria: "Filmes",
    titulo: "O Lorax",
    descricao: "Um guardião da floresta mostra as consequências do desmatamento",
    link: "https://www.tokyvideo.com/br/video/o-lorax-em-busca-da-trufula-perdida-2",
    imagem: "assets/Lorax.png"
  },

  {
    categoria: "Filmes",
    titulo: "Rio",
    descricao: "Um filme que mostra a resistência de espécies em extinção!",
    link: "https://www.tokyvideo.com/br/video/rio-4",
    imagem: "assets/Rio.jpg"
  },

  {
    categoria: "Aulas",
    titulo: "Como separar resíduos",
    descricao: "Aprenda o básico sobre coleta seletiva.",
    link: "https://youtu.be/wPY-IgTBJCw?si=tTXeCwIAz41L-Tit",
    imagem: "assets/LixoSeparado.jpg"
  },

  {
    categoria: "Aulas",
    titulo: "Compostagem em casa",
    descricao: "Guia introdutório para reaproveitamento de resíduos orgânicos.",
    link: "https://youtu.be/MnpUWPUXGu4?si=NfYWOCY61a8_IfjR",
    imagem: "assets/Composto.jpg"
  },

  {
    categoria: "Aulas",
    titulo: "Economia de água",
    descricao: "Atitudes simples para reduzir o consumo de água.",
    link: "https://youtu.be/oVADyHI9GIg?si=wbJKIrhld2-Me56V",
    imagem: "assets/Agua.jpg"
  },

  {
    categoria: "Aulas",
    titulo: "Economia de energia",
    descricao: "Atitudes simples para reduzir o consumo de energia.",
    link: "https://youtu.be/EBBvQlUNt5E?si=enqQcaEyXbPPqaAi",
    imagem: "assets/Energia.jpg"
  },

  {
    categoria: "Aulas",
    titulo: "Energias renováveis e não renováveis",
    descricao: "Saiba a diferença e alguns exemplos de energias renováveis e não renováveis",
    link: "https://youtu.be/bdgYTLW4ec4?si=MgsmDlrTQUiv2TPo",
    imagem: "assets/Eolica.jpg"
  },

  {
  categoria: "Aulas",
  titulo: "Sustentabilidade",
  descricao: "Entenda o conceito de sustentabilidade e sua importância para o futuro do planeta.",
  link: "https://youtu.be/I9kiY2Nay7s?si=AzKbZ8yZvycBqu3d",
  imagem: "assets/sustentabilidadecore.jpg"
},

{
  categoria: "Aulas",
  titulo: "Objetivos de Desenvolvimento Sustentável (ODS)",
  descricao: "Conheça os ODS e suas propostas para um desenvolvimento mais sustentável.",
  link: "https://youtu.be/FXmgP3BXSEg?si=nNKRN1731N8bgxIw",
  imagem: "assets/ODS.jpg"
},

{
  categoria: "Aulas",
  titulo: "Aquecimento Global",
  descricao: "Entenda o aquecimento global, suas causas e consequências para o planeta.",
  link: "https://youtu.be/vzDWFsfrFGY?si=0X6M6O7_tdPZVjRG",
  imagem: "assets/Aquecimento global.jpg"
},

{
  categoria: "Aulas",
  titulo: "Tecnologia e Sustentabilidade",
  descricao: "Conheça como a tecnologia pode contribuir para práticas e soluções mais sustentáveis.",
  link: "https://youtu.be/9VZ6kHUBr6A?si=MRUyHK8aRGagcf0L",
  imagem: "assets/tecnologiasustentavel.jpg"
},

{
  categoria: "Aulas",
  titulo: "Lixo Eletrônico",
  descricao: "Entenda os impactos do lixo eletrônico e a importância do descarte adequado.",
  link: "https://youtu.be/NNvvZjVSp9M?si=hC3yCFNbQmRQv_-q",
  imagem: "assets/lixoeletronico.jpg"
}
  
];


const container = document.getElementById("contentRows");

if (container) {

  [...new Set(conteudos.map(item => item.categoria))].forEach(categoria => {

    const items = conteudos.filter(
      item => item.categoria === categoria
    );

    const row = document.createElement("section");

    row.className = "content-row";

    row.innerHTML = `

      <div class="content-row-header">

        <h2>${categoria}</h2>

        <span class="small-note">
          ${items.length} conteúdos
        </span>

      </div>


      <div class="carousel">

        ${items.map(item => `

          <article class="content-card">

            <div class="content-cover">

              <img
                src="${item.imagem}"
                alt="Capa de ${item.titulo}"
              >

            </div>


            <div class="content-info">

              <h3>${item.titulo}</h3>

              <p>${item.descricao}</p>

              <a
                class="watch"
                href="${item.link}"
                target="_blank"
                rel="noopener"
              >
                Acessar conteúdo →
              </a>

            </div>

          </article>

        `).join("")}

      </div>
    `;

    container.appendChild(row);

  });

}