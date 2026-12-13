// Ano no rodapé
document.getElementById("year").textContent = new Date().getFullYear();

// Header com fundo ao rolar + barra de progresso
const header = document.querySelector("header.navigation");
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.documentElement.style.setProperty("--progress", max > 0 ? scrollY / max : 0);
  header.classList.toggle("scrolled", scrollY > 8);
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Revela elementos ao entrarem na tela.
// Os que entram juntos aparecem em sequência; um que entra sozinho não espera.
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries
      .filter((e) => e.isIntersecting)
      .sort(
        (a, b) =>
          a.boundingClientRect.top - b.boundingClientRect.top ||
          a.boundingClientRect.left - b.boundingClientRect.left
      )
      .forEach((entry, i) => {
        entry.target.style.setProperty("--rd", `${i * 130}ms`);
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
  },
  { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Destaca o link do menu da seção visível
const links = document.querySelectorAll(".nav-links a");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`)
      );
    }
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll("main section[id]").forEach((s) => sectionObserver.observe(s));

// Brilho dos cards acompanhando o mouse
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});
