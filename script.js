let currentPageIndex = 0;
const pages = document.querySelectorAll(".page");
const totalPages = pages.length;
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const currentPageSpan = document.getElementById("currentPage");
const totalPagesSpan = document.getElementById("totalPages");
const pageIndicator = document.getElementById("pageIndicator");

// FIX: z-index por página (primera arriba, última abajo)
pages.forEach((p, i) => {
  p.style.zIndex = (totalPages - i).toString();
});

// Inicializar
totalPagesSpan.textContent = totalPages;

// Crear dots
for (let i = 0; i < totalPages; i++) {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goToPage(i));
  dot.title = `Página ${i + 1}`;
  pageIndicator.appendChild(dot);
}

function updateButtons() {
  currentPageSpan.textContent = currentPageIndex + 1;
  prevBtn.disabled = currentPageIndex === 0;
  nextBtn.disabled = currentPageIndex === totalPages - 1;

  // Actualizar dots
  document.querySelectorAll(".dot").forEach((dot, index) => {
    dot.classList.toggle("active", index === currentPageIndex);
  });
}

function goToPage(pageIndex) {
  if (
    pageIndex < 0 ||
    pageIndex >= totalPages ||
    pageIndex === currentPageIndex
  )
    return;

  if (pageIndex > currentPageIndex) {
    // Avanzar páginas - voltear las páginas anteriores
    for (let i = currentPageIndex; i < pageIndex; i++) {
      pages[i].classList.add("turning");
      requestAnimationFrame(() => {
        pages[i].classList.add("turned");
        pages[i].classList.remove("turning");
      });
    }
  } else if (pageIndex < currentPageIndex) {
    // Retroceder páginas - devolver las páginas
    for (let i = currentPageIndex - 1; i >= pageIndex; i--) {
      pages[i].classList.add("turning");
      requestAnimationFrame(() => {
        pages[i].classList.remove("turned", "turning");
      });
    }
  }

  currentPageIndex = pageIndex;
  updateButtons();
}

prevBtn.addEventListener("click", () => {
  if (currentPageIndex > 0) {
    goToPage(currentPageIndex - 1);
  }
});

nextBtn.addEventListener("click", () => {
  if (currentPageIndex < totalPages - 1) {
    goToPage(currentPageIndex + 1);
  }
});

// Navegación con teclado
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    prevBtn.click();
  } else if (e.key === "ArrowRight") {
    nextBtn.click();
  }
});

// Swipe en móvil
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener("touchend", (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  if (touchEndX < touchStartX - 50) {
    nextBtn.click();
  }
  if (touchEndX > touchStartX + 50) {
    prevBtn.click();
  }
}

updateButtons();
