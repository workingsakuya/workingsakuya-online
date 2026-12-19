(() => {
  const movie = document.querySelector("#movie");
  const music = document.querySelector("#music");
  const startPanel = document.querySelector("#intro-start");
  const status = document.querySelector("#status");
  const sceneCount = document.querySelector("#scene-count");
  const sceneHeading = document.querySelector("#scene-heading");
  const sceneChoices = document.querySelector("#touch-choices");
  let currentGroup = null;
  let currentScene = null;
  let mode = "intro-first";

  // Scene buttons address the same-numbered MP4 in the chosen folder.
  // The folder may contain 1t/2t subtitle alternatives; those are not separate buttons.
  const sceneNumbers = {
    1: 10,
    2: 10,
    3: 7,
    4: 10,
    5: 7,
    6: 10,
    7: 10,
    8: 2
  };

  function videoPath(group, file) {
    return `assets/video/${group}/${encodeURIComponent(file)}`;
  }

  function setStatus(text) {
    status.textContent = text;
  }

  function updateSelection() {
    document.querySelectorAll("[data-group]").forEach((button) => {
      const selected = Number(button.dataset.group) === currentGroup;
      button.classList.toggle("selected", selected);
      if (button.classList.contains("touch-choice")) {
        button.setAttribute("aria-pressed", String(selected));
      }
    });
    if (currentGroup === null) {
      sceneHeading.textContent = "Elige una carpeta (1–8)";
      sceneCount.textContent = "—";
      sceneChoices.replaceChildren();
      return;
    }

    const count = sceneNumbers[currentGroup];
    sceneHeading.textContent = `Escenas de la carpeta ${currentGroup}`;
    sceneCount.textContent = `${count} disponibles`;
    sceneChoices.replaceChildren();
    for (let number = 1; number <= count; number += 1) {
      const button = document.createElement("button");
      button.className = "touch-choice scene-choice";
      button.type = "button";
      button.textContent = String(number);
      button.setAttribute("aria-label", `Carpeta ${currentGroup}, escena ${number}`);
      button.classList.toggle("selected", number === currentScene);
      button.addEventListener("click", () => playScene(number));
      sceneChoices.append(button);
    }
  }

  function makeGroupButton(group, extraClass) {
    const button = document.createElement("button");
    button.className = extraClass;
    button.type = "button";
    button.dataset.group = String(group);
    button.textContent = String(group);
    button.setAttribute("aria-label", `Carpeta ${group}`);
    button.addEventListener("click", () => selectGroup(group));
    return button;
  }

  for (let group = 1; group <= 8; group += 1) {
    document.querySelector("#left-choices").append(makeGroupButton(group, "side-choice"));
    document.querySelector("#right-choices").append(makeGroupButton(group, "side-choice"));
  }

  function playIntroLoop() {
    mode = "intro-loop";
    movie.loop = true;
    movie.muted = true;
    movie.src = videoPath(0, "1.mp4");
    movie.play().catch(() => setStatus("Pulsa START para activar la reproducción."));
    music.currentTime = 0;
    music.play().catch(() => setStatus("Intro en bucle · toca una vez para activar ws.mp3"));
    startPanel.hidden = false;
    setStatus("Intro en bucle · START o elige una carpeta");
  }

  function beginGame() {
    movie.pause();
    music.pause();
    music.currentTime = 0;
    mode = "menu";
    currentGroup = 1;
    currentScene = null;
    startPanel.hidden = true;
    updateSelection();
    setStatus("Carpeta 1 · elige una escena");
  }

  function selectGroup(group) {
    movie.pause();
    music.pause();
    music.currentTime = 0;
    mode = "menu";
    currentGroup = group;
    currentScene = null;
    startPanel.hidden = true;
    updateSelection();
    setStatus(`Carpeta ${group} · elige una escena`);
  }

  function playScene(number) {
    if (currentGroup === null) return;
    movie.pause();
    music.pause();
    music.currentTime = 0;
    mode = "scene";
    currentScene = number;
    document.querySelectorAll(".scene-choice").forEach((button) => {
      button.classList.toggle("selected", Number(button.textContent) === number);
    });
    movie.loop = false;
    movie.muted = false;
    movie.src = videoPath(currentGroup, `${number}.mp4`);
    setStatus(`Carpeta ${currentGroup} · escena ${number}`);
    movie.play().catch(() => setStatus("Pulsa la escena otra vez para iniciar el vídeo."));
  }

  document.querySelector("#start").addEventListener("click", beginGame);
  document.querySelector("#start-small").addEventListener("click", beginGame);

  // Browsers may block background audio until the first touch/click.
  document.addEventListener("pointerdown", () => {
    if (mode === "intro-loop" && music.paused) music.play().catch(() => {});
  }, { passive: true });

  movie.addEventListener("ended", () => {
    if (mode === "intro-first") {
      playIntroLoop();
    } else if (mode === "scene") {
      setStatus(`Carpeta ${currentGroup} · escena ${currentScene} terminada`);
    }
  });
  movie.addEventListener("error", () => {
    if (mode !== "intro-first") setStatus("No se pudo abrir este vídeo.");
  });

  movie.loop = false;
  movie.muted = true;
  movie.src = videoPath(0, "0.mp4");
  movie.play().catch(() => setStatus("Pulsa START para iniciar la intro."));
  updateSelection();
})();
