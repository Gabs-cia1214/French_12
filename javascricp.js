function btn() {
    const maisTexto = document.getElementById("mais");
    const botao = document.querySelector("button");

    if (maisTexto.style.display === "none") {
      maisTexto.style.display = "inline";
      botao.textContent = "Menos informação";
    } else {
      maisTexto.style.display = "none";
      botao.textContent = "Mais informação";
    }
  }
  