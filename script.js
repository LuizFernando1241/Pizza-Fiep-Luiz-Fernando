const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");
const overlay = document.getElementById("overlay");
toggle.addEventListener("click", () => {
  menu.classList.toggle("active");
  overlay.classList.toggle("active");
});
overlay.addEventListener("click", () => {
  menu.classList.remove("active");
  overlay.classList.remove("active");
});
const enviarBtn = document.getElementById("enviarBtn");
const contatoForm = document.getElementById("contatoForm");
enviarBtn.addEventListener("click", (e) => {
  e.preventDefault();
  if (!contatoForm.checkValidity()) {
    alert("Por favor, preencha todos os campos corretamente!");
    return;
  }
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const mensagem = document.getElementById("mensagem").value;
  const numeroWhatsApp = "5541999999999"; 
  const textoMensagem = `Olá!%0A%0ANome: ${nome}%0AEmail: ${email}%0A%0AMensagem:%0A${mensagem}`;
  const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${textoMensagem}`;
  window.open(urlWhatsApp, "_blank");
    contatoForm.reset();
}); 

