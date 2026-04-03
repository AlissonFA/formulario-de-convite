// 1. Pegar o input de arquivo, span e o erro
const fileInput = document.getElementById("file-upload");
const fileNameSpan = document.getElementById("file-name");
const errorDiv = document.getElementById("error-message");

// 2. Pega quando o valor do input mudar (quando escolher o arquivo)
fileInput.addEventListener("change", function () {
  // Se houver algum arquivo selecionado...
  if (this.files && this.files.length > 0) {
    // Pegar apenas o nome do primeiro arquivo
    const name = this.files[0].name;
    fileNameSpan.textContent = name;

    /* Troca a cor */
    fileNameSpan.style.color = "var(--text-body)";

    // Esconde o erro se ele estiver aparecendo
    errorDiv.style.display = "none";
  } else {
    // Se ele cancelar ou não escolher nada...
    fileNameSpan.textContent = "Nenhum arquivo selecionado";

    // Volta para a cor padrão caso o usuário cancele
    fileNameSpan.style.color = "var(--input-placeholder)";

    // Mostra o erro
    errorDiv.style.display = "flex";
  }
});
