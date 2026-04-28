const projects = [
  {
    id: "reembolso-facil",
    name: "Sistema de Reembolso",
    category: "software",
    description: "O Reembolso Fácil é uma aplicação web que permite que usuários solicitem reembolsos de forma simples, enquanto administradores conseguem gerenciar, aprovar ou recusar essas solicitações com facilidade.",
    techs: "HTML, CSS, JavaScript",
    link: "/Projetos/reembolso-facil-main/src/pages/login.html"
  },
  {
    id: "site-instrutor-de-tiro",
    name: "Site Instrutor de Tiro",
    category: "site",
    description: "Um espaço dedicado à excelência no tiro esportivo e defensivo, onde você encontra informações sobre o instrutor, cursos disponíveis e a conveniência de agendar seu treinamento diretamente com o instrutor.",
    techs: "HTML, CSS",
    link: "/Projetos/Site-Instrutor-de-Tiro/index.html"
  },


  /*
    Para adicionar novos projetos no futuro, copie o bloco acima e cole abaixo,
    separando cada projeto por vírgula. Exemplo:

  ,{
    id: "novo-projeto",
    name: "Nome do Projeto",
    category: "software",
    description: "Descrição breve do projeto.",
    techs: "HTML, CSS, JavaScript",
    link: "/Projetos/reembolso-facil-main/src/pages/login.html"
  }
  */
];

const projectsGrid = document.getElementById("projectsGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const emptyMessage = document.getElementById("emptyMessage");
const totalProjects = document.getElementById("totalProjects");
const menuButton = document.getElementById("menuButton");
const nav = document.getElementById("nav");

document.getElementById("year").textContent = new Date().getFullYear();

menuButton.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

function formatCategory(category) {
  const names = {
    site: "Site",
    software: "Software",
    programacao: "Programação",
    estudo: "Estudo"
  };

  return names[category] || category;
}

function renderProjects() {
  const search = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(search) ||
      project.description.toLowerCase().includes(search) ||
      project.techs.toLowerCase().includes(search);

    const matchesCategory = category === "todos" || project.category === category;

    return matchesSearch && matchesCategory;
  });

  totalProjects.textContent = projects.length;
  projectsGrid.innerHTML = "";

  if (filteredProjects.length === 0) {
    emptyMessage.style.display = "block";
    return;
  }

  emptyMessage.style.display = "none";

  filteredProjects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    card.innerHTML = `
      <h3>${project.name}</h3>
      <p>${project.description}</p>

      <div class="project-meta">
        <span class="badge">${formatCategory(project.category)}</span>
      </div>

      <p class="tech"><strong>Tecnologias:</strong> ${project.techs}</p>

      <div class="project-actions">
        ${
          project.link
            ? `<a href="${project.link}" target="_blank" rel="noopener noreferrer">Abrir projeto</a>`
            : `<a href="#contato">Sem link ainda</a>`
        }
      </div>
    `;

    projectsGrid.appendChild(card);
  });
}

searchInput.addEventListener("input", renderProjects);
categoryFilter.addEventListener("change", renderProjects);

renderProjects();
