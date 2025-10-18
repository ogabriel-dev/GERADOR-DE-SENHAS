const gerarBtn = document.getElementById("gerar");
const copiarBtn = document.getElementById("copiar");
const senhaInput = document.getElementById("senha-input");
const senhaBox = document.getElementById("senha-gerada");
const tamanhoInput = document.getElementById("tamanho");
const tamanhoValor = document.getElementById("tamanho-valor");

const maiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const minusculas = "abcdefghijklmnopqrstuvwxyz";
const numeros = "0123456789";
const simbolos = "!@#$%^&*_";

tamanhoInput.addEventListener("input", () => {
  tamanhoValor.textContent = tamanhoInput.value;
});

function gerarSenha() {
  const tamanho = parseInt(tamanhoInput.value);
  const incluirMaiusculas = document.getElementById("maiusculas").checked;
  const incluirMinusculas = document.getElementById("minusculas").checked;
  const incluirNumeros = document.getElementById("numeros").checked;
  const incluirSimbolos = document.getElementById("simbolos").checked;

  if (
    !incluirMaiusculas &&
    !incluirMinusculas &&
    !incluirNumeros &&
    !incluirSimbolos
  ) {
    alert("Selecione pelo menos uma opção para gerar a senha.");
    return;
  }

  let pool = "";
  if (incluirMaiusculas) pool += maiusculas;
  if (incluirMinusculas) pool += minusculas;
  if (incluirNumeros) pool += numeros;
  if (incluirSimbolos) pool += simbolos;

  let senha = "";
  for (let i = 0; i < tamanho; i++) {
    senha += pool.charAt(Math.floor(Math.random() * pool.length));
  }

  senhaInput.value = senha;
  senhaBox.style.display = "block";
}

copiarBtn.addEventListener("click", () => {
  senhaInput.select();
  document.execCommand("copy");
  copiarBtn.textContent = "✅ Copiado!";
  setTimeout(() => (copiarBtn.textContent = "📋 Copiar"), 2000);
});

gerarBtn.addEventListener("click", gerarSenha);

gerarSenha();
