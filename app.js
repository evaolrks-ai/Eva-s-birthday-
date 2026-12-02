
/* EVA'S BIRTHDAY — COMPLETE JAVASCRIPT */

(() => {
  "use strict";

  const PHOTO_FOLDER = "photos";
  const STORAGE_KEY = "evaBirthdayFavorites";

  // Все 400 фотографий из твоего списка
  const photoNumbers = [
    7447,7448,7450,7451,7452,7455,7457,7459,7462,7463,
    7465,7467,7469,7473,7475,7476,7477,7478,7480,7482,
    7484,7487,7488,7490,7491,7493,7495,7500,7502,7504,
    7508,7510,7511,7515,7518,7520,7523,7524,7526,7529,
    7531,7534,7537,7539,7542,7545,7547,7549,7552,7553,
    7556,7558,7561,7563,7566,7574,7577,7584,7586,7589,
    7592,7593,7595,7597,7600,7601,7602,7604,7610,7611,
    7616,7618,7619,7622,7623,7625,7629,7630,7632,7635,
    7638,7640,7641,7648,7650,7653,7655,7657,7659,7660,
    7664,7665,7667,7668,7671,7673,7674,7677,7678,7679,
    7686,7687,7688,7689,7690,7691,7694,7696,7698,7700,
    7703,7706,7708,7711,7713,7714,7717,7720,7722,7725,
    7728,7732,7735,7737,7741,7744,7746,7749,7751,7753,
    7756,7757,7759,7760,7763,7765,7766,7767,7771,7773,
    7774,7777,7781,7785,7787,7790,7794,7797,7801,7803,
    7807,7811,7814,7817,7819,7820,7822,7828,7831,7832,
    7833,7836,7838,7839,7840,7843,7846,7847,7848,7852,
    7854,7856,7858,7861,7866,7870,7871,7873,7876,7878,
    7879,7882,7884,7888,7889,7891,7892,7893,7896,7899,
    7901,7903,7905,7913,7916,7919,7920,7922,7924,7926,
    7929,7931,7933,7935,7937,7943,7944,7946,7948,7951,
    7954,7958,7960,7961,7965,7967,7970,7972,7974,7976,
    7978,7980,7983,7984,7986,7988,7992,7994,7996,8000,
    8002,8003,8008,8011,8015,8017,8020,8023,8025,8027,
    8030,8034,8036,8040,8043,8045,8048,8055,8056,8062,
    8064,8066,8067,8069,8075,8077,8080,8081,8085,8088,
    8093,8096,8108,8111,8114,8117,8119,8120,8126,8127,
    8133,8136,8138,8139,8141,8143,8147,8150,8151,8152,
    8155,8157,8161,8165,8169,8171,8174,8175,8179,8183,
    8196,8201,8202,8205,8209,8213,8215,8219,8225,8227,
    8228,8230,8232,8234,8237,8242,8244,8245,8248,8250,
    8253,8255,8259,8262,8263,8266,8269,8272,8274,8278,
    8280,8285,8287,8289,8295,8297,8300,8303,8305,8306,
    8309,8314,8317,8321,8322,8323,8326,8328,8332,8334,
    8336,8340,8344,8345,8348,8351,8354,8357,8359,8362,
    8364,8366,8368,8370,8375,8381,8382,8385,8388,8392,
    8395,8398,8400,8402,8404,8406,8410,8412,8414,8417,
    8419,8420,8424,8428,8429,8432,8439,8442,8445,8447,
    8451,8454,8455,8459,8461,8464,8469,8470,8472,8475,
    8476,8478,8480,8484,8487,8488,8494,8497,8500,8506
  ];

  const allPhotos = photoNumbers.map((number, index) => ({
    id: String(index + 1).padStart(3, "0"),
    number,
    filename: `IMG_${number}.jpg`,
    src: `${PHOTO_FOLDER}/IMG_${number}.jpg`
  }));

  const $ = id => document.getElementById(id);

  const photoGrid = $("photoGrid");
  const emptyState = $("emptyState");
  const viewer = $("viewer");
  const closeButton = $("close");
  const prevButton = $("prev");
  const nextButton = $("next");
  const largePhoto = $("largePhoto");
  const photoNumber = $("photoNumber");
  const downloadButton = $("download");
  const favoriteButton = $("favorite");
  const shareButton = $("share");
  const toast = $("toast");
  const favoriteCount = $("favoriteCount");
  const photoCount = $("photoCount");

  if (!photoGrid) {
    console.error("Photo gallery element not found.");
    return;
  }

  const isFavoritesPage =
    window.location.pathname.toLowerCase().endsWith("favorites.html");

  let favorites;

  try {
    favorites = new Set(
      JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")
    );
  } catch {
    favorites = new Set();
  }

  let visiblePhotos = [];
  let currentIndex = -1;
  let toastTimer;

  function saveFavorites() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([...favorites])
    );

    updateFavoriteCount();
  }

  function updateFavoriteCount() {
    if (favoriteCount) {
      favoriteCount.textContent = favorites.size;
    }
  }

  function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("active");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("active");
    }, 2200);
  }

  function renderGallery() {
    visiblePhotos = isFavoritesPage
      ? allPhotos.filter(photo => favorites.has(photo.id))
      : [...allPhotos];

    photoGrid.innerHTML = "";

    if (photoCount) {
      photoCount.textContent = visiblePhotos.length;
    }

    if (emptyState) {
      emptyState.hidden = visiblePhotos.length > 0;
    }

    visiblePhotos.forEach(photo => {
      const card = document.createElement("article");

      card.className = "photo-card";
      card.dataset.photoId = photo.id;

      card.innerHTML = `
        <button class="photo-open" type="button"
          aria-label="Open ${photo.filename}">
          <img
            class="photo-image"
            src="${photo.src}"
            alt="Birthday photo ${photo.number}"
            loading="lazy"
          >
        </button>

        <div class="photo-overlay">
          <span class="photo-label">${photo.filename}</span>

          <div class="photo-actions">
            <button
              class="photo-action photo-download"
              type="button"
              title="Download"
              aria-label="Download photo"
            >↓</button>

            <button
              class="photo-action photo-favorite ${favorites.has(photo.id) ? "is-favorite" : ""}"
              type="button"
              title="Add to Favorites"
              aria-label="Add to favorites"
            >${favorites.has(photo.id) ? "♥" : "♡"}</button>
          </div>
        </div>
      `;

      const image = card.querySelector("img");

      image.addEventListener("error", () => {
        card.remove();

        visiblePhotos = visiblePhotos.filter(
          item => item.id !== photo.id
        );

        if (photoCount) {
          photoCount.textContent = visiblePhotos.length;
        }

        if (emptyState) {
          emptyState.hidden = visiblePhotos.length > 0;
        }
      }, { once: true });

      card.querySelector(".photo-open").addEventListener(
        "click",
        () => openViewer(photo.id)
      );

      card.querySelector(".photo-download").addEventListener(
        "click",
        () => downloadPhoto(photo)
      );

      card.querySelector(".photo-favorite").addEventListener(
        "click",
        () => toggleFavorite(photo.id)
      );

      photoGrid.appendChild(card);
    });

    updateFavoriteCount();
  }

  function toggleFavorite(id) {
    if (favorites.has(id)) {
      favorites.delete(id);
      showToast("Removed from Favorites");
    } else {
      favorites.add(id);
      showToast("Added to Favorites");
    }

    saveFavorites();
    renderGallery();

    if (
      currentIndex !== -1 &&
      viewer &&
      viewer.classList.contains("active")
    ) {
      const newIndex = visiblePhotos.findIndex(
        photo => photo.id === id
      );

      if (isFavoritesPage && newIndex === -1) {
        closeViewer();
      } else if (newIndex !== -1) {
        currentIndex = newIndex;
        updateViewer();
      }
    }
  }

  function openViewer(id) {
    const index = visiblePhotos.findIndex(
      photo => photo.id === id
    );

    if (index === -1 || !viewer) return;

    currentIndex = index;

    updateViewer();

    viewer.classList.add("active");
    viewer.setAttribute("aria-hidden", "false");

    document.body.classList.add("viewer-open");

    history.replaceState(null, "", `#photo-${id}`);
  }

  function closeViewer() {
    if (!viewer) return;

    viewer.classList.remove("active");
    viewer.setAttribute("aria-hidden", "true");

    document.body.classList.remove("viewer-open");

    currentIndex = -1;

    history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
  }

  function updateViewer() {
    const photo = visiblePhotos[currentIndex];

    if (!photo) return;

    if (largePhoto) {
      largePhoto.src = photo.src;
      largePhoto.alt = `Birthday photo ${photo.number}`;
    }

    if (photoNumber) {
      photoNumber.textContent = photo.filename;
    }

    if (favoriteButton) {
      const active = favorites.has(photo.id);

      favoriteButton.textContent = active
        ? "♥ Added to Favorites"
        : "♡ Add to Favorites";

      favoriteButton.classList.toggle(
        "is-favorite",
        active
      );
    }

    if (prevButton) {
      prevButton.disabled = visiblePhotos.length < 2;
    }

    if (nextButton) {
      nextButton.disabled = visiblePhotos.length < 2;
    }
  }

  function moveViewer(direction) {
    if (!visiblePhotos.length || currentIndex === -1) return;

    currentIndex =
      (currentIndex + direction + visiblePhotos.length)
      % visiblePhotos.length;

    updateViewer();

    history.replaceState(
      null,
      "",
      `#photo-${visiblePhotos[currentIndex].id}`
    );
  }

  function downloadPhoto(photo) {
    const link = document.createElement("a");

    link.href = photo.src;
    link.download = photo.filename;

    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  async function sharePhoto() {
    const photo = visiblePhotos[currentIndex];

    if (!photo) return;

    const url = new URL(
      `index.html#photo-${photo.id}`,
      window.location.href
    ).href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Eva's Birthday",
          text: photo.filename,
          url
        });
      } else if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
        showToast("Photo link copied");
      } else {
        showToast("Sharing is not available");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        showToast("Could not share this photo");
      }
    }
  }

  if (closeButton) {
    closeButton.addEventListener("click", closeViewer);
  }

  if (prevButton) {
    prevButton.addEventListener("click", () => moveViewer(-1));
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => moveViewer(1));
  }

  if (favoriteButton) {
    favoriteButton.addEventListener("click", () => {
      const photo = visiblePhotos[currentIndex];

      if (photo) {
        toggleFavorite(photo.id);
      }
    });
  }

  if (downloadButton) {
    downloadButton.addEventListener("click", () => {
      const photo = visiblePhotos[currentIndex];

      if (photo) downloadPhoto(photo);
    });
  }

  if (shareButton) {
    shareButton.addEventListener("click", sharePhoto);
  }

  if (viewer) {
    viewer.addEventListener("click", event => {
      if (event.target === viewer) {
        closeViewer();
      }
    });
  }

  document.addEventListener("keydown", event => {
    if (!viewer || !viewer.classList.contains("active")) return;

    if (event.key === "Escape") closeViewer();
    if (event.key === "ArrowLeft") moveViewer(-1);
    if (event.key === "ArrowRight") moveViewer(1);
  });

  renderGallery();

  const hashMatch = window.location.hash.match(
    /^#photo-(\d{3})$/
  );

  if (hashMatch) {
    const photo = visiblePhotos.find(
      item => item.id === hashMatch[1]
    );

    if (photo) openViewer(photo.id);
  }

})();
