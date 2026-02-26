const sair = document.getElementById("Sair")

sair.addEventListener("click", function (event){
    event.preventDefault();
    if (confirm("Você quer mesmo sair?")){
            const overlay = document.createElement("div");
            overlay.classList.add("overlay-preta");
            overlay.textContent = ("saindo da sessão...")
            document.body.appendChild(overlay);

            setTimeout(() => {
                overlay.classList.add("ativa")
            }, 10)
        
    }else{
        alert("OK.")
    }
})