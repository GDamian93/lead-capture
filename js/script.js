const form = document.getElementById("leadForm");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", function(event){

    const nome = form.nome.value.trim();
    const email = form.email.value.trim();

    if(nome.length < 3){
        event.preventDefault();

        mensagem.textContent =
            "Nome deve ter pelo menos 3 letras.";

        return;
    }

    const regexEmail =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!regexEmail.test(email)){
        event.preventDefault();

        mensagem.textContent =
            "Email inválido.";

        return;
    }

    mensagem.textContent =
        "Enviando...";
});