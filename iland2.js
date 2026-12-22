
document.addEventListener("DOMContentLoaded", () => {

  // =================================
  // 1. FILTER PESERTA
  // =================================

  const pesertaCards = document.querySelectorAll(".peserta-card");
  const pesertaSection = document.querySelector("#peserta");

  // menambahkan nama dan tanda khusus pada kartu peserta
  pesertaCards.forEach(card => {
    const image = card.querySelector("img");
    const status = card.querySelector(".status");

    // memberi tanda pada peserta yang debut
    if (status && status.classList.contains("debut")) {
      card.classList.add("is-debut");
    }

    // mengambil nama peserta dari alt gambar
    if (image && !card.querySelector(".peserta-name")) {
      const name = document.createElement("h4");
      name.className = "peserta-name";
      name.textContent = image.alt.replace(/^Foto\s*/i, "").trim();

      image.insertAdjacentElement("afterend", name);
    }
  });

  // membuat container tombol filter
  const filterButtons = document.createElement("div");
  filterButtons.classList.add("filter-btns");

  // membuat tombol filter
  filterButtons.innerHTML = `
    <button type="button" class="active" data-filter="all">Semua</button>
    <button type="button" data-filter="debut">Debut</button>
    <button type="button" data-filter="eliminated">Tereliminasi</button>
  `;

  pesertaSection.prepend(filterButtons);

  const buttons = filterButtons.querySelectorAll("button");

  // mengatur filter berdasarkan status peserta
  buttons.forEach(button => {
    button.addEventListener("click", () => {

      const filter = button.dataset.filter;

      // mengubah tombol yang sedang aktif
      buttons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      // menampilkan peserta sesuai filter
      pesertaCards.forEach(card => {
        const status = card.querySelector(".status");

        const isDebut = status.classList.contains("debut");
        const isEliminated = status.classList.contains("eliminated");

        let showCard = true;

        if (filter === "debut") {
          showCard = isDebut;
        } else if (filter === "eliminated") {
          showCard = isEliminated;
        }

        card.style.display = showCard ? "" : "none";
      });
    });
  });


  // =================================
  // 2. POPUP DETAIL PESERTA
  // =================================

  // membuat elemen popup
  const modal = document.createElement("div");
  modal.classList.add("detail-modal");

  modal.innerHTML = `
    <div class="modal-content" role="dialog"
         aria-modal="true" aria-labelledby="modalName">

      <button type="button" class="close-modal"
              aria-label="Tutup popup">&times;</button>

      <div class="modal-body">
        <img class="modal-image" src="" alt="">

        <div class="modal-info">
          <span class="modal-rank"></span>
          <h2 id="modalName"></h2>
          <span class="modal-status"></span>
          <p class="modal-description"></p>
        </div>
      </div>

    </div>
  `;

  document.body.appendChild(modal);

  const modalImage = modal.querySelector(".modal-image");
  const modalRank = modal.querySelector(".modal-rank");
  const modalName = modal.querySelector("#modalName");
  const modalStatus = modal.querySelector(".modal-status");
  const modalDescription = modal.querySelector(".modal-description");
  const closeButton = modal.querySelector(".close-modal");

  // menampilkan informasi peserta saat kartu diklik
  pesertaCards.forEach(card => {

    card.addEventListener("click", () => {

      const image = card.querySelector("img");
      const description = card.querySelector("p");
      const status = card.querySelector(".status");
      const rank = card.querySelector("h3");

      // mengambil data peserta dari kartu
      const nama = image.alt.replace(/^Foto\s*/i, "");

      modalImage.src = image.src;
      modalImage.alt = image.alt;

      modalRank.textContent = rank.textContent;
      modalName.textContent = nama;
      modalDescription.textContent = description.textContent;

      // menampilkan status peserta
      modalStatus.textContent = status.textContent;
      modalStatus.className = "modal-status " +
        (status.classList.contains("debut") ? "debut" : "eliminated");

      // membuka popup
      modal.classList.add("is-open");
      document.body.style.overflow = "hidden";

      closeButton.focus();
    });

  });

  // fungsi menutup popup
  function closeModal() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  closeButton.addEventListener("click", closeModal);

  // menutup popup ketika area luar diklik
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeModal();
    }
  });

  // menutup popup menggunakan tombol ESC
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });


  // =================================
  // 3. DARK MODE
  // =================================

  const darkButton = document.createElement("button");

  darkButton.id = "darkModeBtn";
  darkButton.type = "button";

  document.body.appendChild(darkButton);

  // membaca tema yang sebelumnya dipilih
  let savedTheme = null;

  try {
    savedTheme = localStorage.getItem("iland2-theme");
  } catch (error) {
    savedTheme = null;
  }

  // mengatur tema awal
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }

  // memperbarui tulisan tombol
  function updateDarkButton() {
    if (document.body.classList.contains("dark-mode")) {
      darkButton.textContent = "☀️ Light Mode";
    } else {
      darkButton.textContent = "🌙 Dark Mode";
    }
  }

  updateDarkButton();

  // mengganti tema ketika tombol diklik
  darkButton.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const currentTheme =
      document.body.classList.contains("dark-mode")
        ? "dark"
        : "light";

    // menyimpan pilihan tema
    try {
      localStorage.setItem("iland2-theme", currentTheme);
    } catch (error) {
      console.log("Tema tidak dapat disimpan.");
    }

    updateDarkButton();
  });

});
