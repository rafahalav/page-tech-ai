const translations = {
  "pt-BR": {
    navAbout:"Sobre",navExpertise:"Competências",navServices:"Serviços",navProjects:"Projetos",navContact:"Contato",talk:"Vamos conversar",
    heroEyebrow:"TECNOLOGIA • IA • ENGENHARIA",heroTitle:'Experiência que conecta<br><span>tecnologia e soluções.</span>',heroLead:"Uma trajetória construída na prática, conectando engenharia, infraestrutura, desenvolvimento de software e inteligência artificial.",seeProjects:"Explorar projetos",contactMe:"Entrar em contato",years:"anos de experiência profissional",practice:"conhecimento aplicado na prática",
    aboutKicker:"SOBRE MIM",aboutTitle:'Uma carreira em evolução.<br><span>Uma visão multidisciplinar.</span>',aboutText:"Minha trajetória profissional reúne mais de 25 anos de experiência prática em diferentes áreas técnicas — da elétrica e manutenção industrial às telecomunicações, infraestrutura de TI, instrução técnica e desenvolvimento de soluções com software e inteligência artificial.",aboutText2:"Hoje, concentro essa experiência na criação de ferramentas, automações e aplicações que aproximam tecnologia de problemas reais.",discover:"Conheça minhas competências",
    expertiseKicker:"ÁREAS DE ATUAÇÃO",expertiseTitle:"Conhecimento conectado.",expertiseLead:"Diferentes disciplinas, uma abordagem: entender o problema e construir soluções.",exp1Title:"Software & Automação",exp1Text:"Desenvolvimento com Python, aplicações web, automação de tarefas e ferramentas orientadas a necessidades práticas.",exp2Title:"Inteligência Artificial",exp2Text:"Aplicações com modelos de IA, integração de APIs, engenharia de prompts e avaliação de respostas.",exp3Title:"Infraestrutura & TI",exp3Text:"Linux, suporte técnico, diagnóstico, troubleshooting e fundamentos de infraestrutura e redes.",exp4Title:"Engenharia & Telecom",exp4Text:"Experiência em sistemas elétricos, manutenção industrial, telecomunicações e fibra óptica.",
    servicesKicker:"COMO POSSO AJUDAR",servicesTitle:"Serviços & soluções.",servicesLead:"Apoio técnico e desenvolvimento orientados por contexto, clareza e viabilidade.",service1Title:"Desenvolvimento de aplicações",service1Text:"Ferramentas, aplicações web e automações sob medida.",service2Title:"Soluções com inteligência artificial",service2Text:"Prototipagem, integração de APIs e fluxos de trabalho assistidos por IA.",service3Title:"Suporte e diagnóstico de TI",service3Text:"Análise técnica, troubleshooting e orientação em ambientes Linux e infraestrutura.",service4Title:"Documentação técnica",service4Text:"Documentação, relatórios, revisão técnica e organização de conhecimento.",serviceNote:"Os serviços são definidos conforme o escopo, os requisitos e a viabilidade de cada projeto.",
    projectsKicker:"TRABALHOS SELECIONADOS",projectsTitle:"Projetos autorais.",cipherText:"Projeto voltado à análise e auditoria de código, com foco em identificar problemas, riscos e oportunidades de melhoria.",textforgeText:"Laboratório pessoal de IA generativa para criação e organização de conteúdo.",pixelforgeText:"Aplicação de geração de imagens com IA, com interface própria e integração com serviço de inferência.",reviewerText:"Ferramenta de apoio à revisão de código, estruturada em análise, qualidade, desempenho e segurança.",lingoText:"Projeto de aprendizagem de idiomas com recursos de conversação, tradução, gramática e exercícios.",electricText:"Projeto dedicado à elaboração e organização de relatórios técnicos na área elétrica.",projectNote:"Descrições resumidas para apresentação inicial. Consulte os repositórios para detalhes técnicos e estado atual de cada projeto.",
    contactKicker:"CONTATO",contactTitle:"Tem um desafio em mente?",contactText:"Vamos conversar sobre sua necessidade e avaliar como posso contribuir.",emailSoon:"Adicionar e-mail de contato",contactNote:"O canal de e-mail será configurado quando o endereço profissional for definido.",rights:"Todos os direitos reservados.",backTop:"Voltar ao topo ↑"
  },
  "en": {
    navAbout:"About",navExpertise:"Expertise",navServices:"Services",navProjects:"Projects",navContact:"Contact",talk:"Let's talk",
    heroEyebrow:"TECHNOLOGY • AI • ENGINEERING",heroTitle:'Experience connecting<br><span>technology and solutions.</span>',heroLead:"A hands-on professional journey connecting engineering, infrastructure, software development and artificial intelligence.",seeProjects:"Explore projects",contactMe:"Get in touch",years:"years of professional experience",practice:"knowledge applied in practice",
    aboutKicker:"ABOUT ME",aboutTitle:'A career in evolution.<br><span>A multidisciplinary perspective.</span>',aboutText:"My professional journey brings together more than 25 years of hands-on experience across technical fields — from electrical systems and industrial maintenance to telecommunications, IT infrastructure, technical instruction and the development of software and AI solutions.",aboutText2:"Today, I apply this experience to building tools, automations and applications that connect technology with real-world problems.",discover:"Explore my expertise",
    expertiseKicker:"AREAS OF EXPERTISE",expertiseTitle:"Connected knowledge.",expertiseLead:"Different disciplines, one approach: understand the problem and build solutions.",exp1Title:"Software & Automation",exp1Text:"Python development, web applications, task automation and tools designed for practical needs.",exp2Title:"Artificial Intelligence",exp2Text:"AI-powered applications, API integration, prompt engineering and response evaluation.",exp3Title:"IT & Infrastructure",exp3Text:"Linux, technical support, diagnostics, troubleshooting and infrastructure and networking fundamentals.",exp4Title:"Engineering & Telecom",exp4Text:"Experience with electrical systems, industrial maintenance, telecommunications and fiber optics.",
    servicesKicker:"HOW I CAN HELP",servicesTitle:"Services & solutions.",servicesLead:"Technical support and development guided by context, clarity and feasibility.",service1Title:"Application development",service1Text:"Custom tools, web applications and automation.",service2Title:"Artificial intelligence solutions",service2Text:"Prototyping, API integration and AI-assisted workflows.",service3Title:"IT support & diagnostics",service3Text:"Technical analysis, troubleshooting and guidance for Linux and infrastructure environments.",service4Title:"Technical documentation",service4Text:"Documentation, reports, technical review and knowledge organization.",serviceNote:"Services are defined according to each project's scope, requirements and feasibility.",
    projectsKicker:"SELECTED WORK",projectsTitle:"Independent projects.",cipherText:"A code analysis and auditing project focused on identifying issues, risks and opportunities for improvement.",textforgeText:"A personal generative AI lab for content creation and organization.",pixelforgeText:"An AI image-generation application with a custom interface and inference-service integration.",reviewerText:"A code-review assistant structured around analysis, quality, performance and security.",lingoText:"A language-learning project featuring conversation, translation, grammar and exercises.",electricText:"A project focused on creating and organizing technical reports in the electrical field.",projectNote:"Short descriptions for this initial presentation. Visit the repositories for technical details and each project's current status.",
    contactKicker:"CONTACT",contactTitle:"Have a challenge in mind?",contactText:"Let's discuss your needs and explore how I can contribute.",emailSoon:"Add contact email",contactNote:"The email channel will be configured once the professional address is defined.",rights:"All rights reserved.",backTop:"Back to top ↑"
  }
};
let currentLanguage = "pt-BR";
const languageToggle = document.getElementById("languageToggle");
function setLanguage(lang) {
  currentLanguage = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  languageToggle.textContent = lang === "pt-BR" ? "EN" : "PT";
  languageToggle.setAttribute("aria-label", lang === "pt-BR" ? "Switch to English" : "Mudar para português");
}
languageToggle.addEventListener("click", () => setLanguage(currentLanguage === "pt-BR" ? "en" : "pt-BR"));
document.getElementById("year").textContent = new Date().getFullYear();
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));
document.getElementById("copyEmail").addEventListener("click", () => {
  const feedback = document.getElementById("contactFeedback");
  feedback.textContent = currentLanguage === "pt-BR"
    ? "Adicione seu endereço profissional no arquivo script.js ou substitua este botão por seu link de contato."
    : "Add your professional email in script.js or replace this button with your contact link.";
});
