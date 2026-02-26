const uploadImagemBNT = document.getElementById("carregarImagem");
const uploadImagem = document.getElementById("uploadDaImagem");
const tags = document.querySelector(".lista-tags");
const input = document.getElementById("tagDoProjeto");

uploadImagemBNT.addEventListener("click", function(){
    console.log(nomeDaImagem);
    uploadImagem.click();
    return;
})
function lerConteudoDoArquivo (arquivo){
    return new Promise ((resolve, reject) => {
        const leitor = new FileReader();
        leitor.onload = () => {
            resolve({ url: leitor.result, nome: arquivo.name})
        }

        leitor.onerror = () => {
            reject(`Erro na leitura do arquivo ${arquivo.name}`)
        }
        leitor.readAsDataURL(arquivo);
    })
}

const imagemPrincipal = document.querySelector(".main-image");
const nomeDaImagem = document.querySelector(".counteiner-imagem-nome p");

uploadImagem.addEventListener("change", async (event) => {
    const arquivo = event.target.files[0];
    
    if (arquivo){
        try{
            const ConteudoDoArquivo = await lerConteudoDoArquivo(arquivo);
            imagemPrincipal.src = ConteudoDoArquivo.url;
            nomeDaImagem.textContent = ConteudoDoArquivo.nome;
        }catch(error){
            console.error(error);
            
        }
    }
})

tags.addEventListener("click", function(event){
    event.preventDefault();
    if (event.target.classList.contains("remove-tags")){
        console.log("Hello word");
        event.target.parentElement.remove();
    }
})

const tagsDisponiveis = ["JavaScript", "Front-End", "FrontEnd", "Back-End", "BackEnd", "Python"]

async function verificarTagsDisponiveis(tagTexto) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const existe = tagsDisponiveis.includes(tagTexto);
            resolve(existe);
        }, 1000);
    })
}

input.addEventListener("keydown", async function(event){
    if (event.key === "Enter"){
        event.preventDefault();
    const tagDoProjeto = document.getElementById("tagDoProjeto").value;

    if(tagDoProjeto.trim() !== ""){
        try{
            const tagexiste = await verificarTagsDisponiveis (tagDoProjeto);
            if (tagexiste) {
                const liDaTag = document.createElement("li");
    const pDaTag = document.createElement("p");
    pDaTag.textContent = `${tagDoProjeto}`;
    const imgDaTag = document.createElement("img");
    imgDaTag.src = "./img/close-black.svg";
    imgDaTag.classList.add("remove-tags");

    tags.appendChild(liDaTag);
    liDaTag.appendChild(pDaTag);
    liDaTag.appendChild(imgDaTag);
            }else{
                alert("Tag não foi encontrada");
            }
        }
    catch (error){
           console.error("Erro ao verificar a existencia da Tag");
           alert("Erro ao verificar a existencia da Tag");
    } 
    }
    }
})

async function publicarProjeto(nomeDoProjeto, descriçãoDoProjeto, tagDoProjeto){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const deuCerto = Math.random() > 0.5;

            if (deuCerto){
            resolve("Projeto publicado com sucesso.")
        }else{
            reject("Não foi possivel publicar o projeto.")
        }
        }, 2000)
    })
}

const btnPublicar = document.querySelector(".button-publicar")

btnPublicar.addEventListener("click", async (event) =>{
    event.preventDefault();
    const nomeDoProjeto = document.getElementById("nomeDoProjeto").value;
    const descriçãoDoProjeto = document.getElementById("descriçãoDoProjeto").value;
    const tagDoProjeto = Array.from(tags.querySelectorAll("p")).map((tag) => tag.textContent);

    try{
        const resultado = await publicarProjeto(nomeDoProjeto, descriçãoDoProjeto, tagDoProjeto);
        console.log(resultado);
        alert("Deu tudo certo");
    }catch (error) {
        console.log("Deu errado");
        alert("Falha na exibição das preferencias");
    }
})

const btnDescartar = document.querySelector(".button-descartar")

btnDescartar.addEventListener("click", (event) => {
    event.preventDefault();
    
    const formulario = document.querySelector("form");
    formulario.reset();

    imagemPrincipal.src = "./img/imagem1.png"
    nomeDaImagem.textContent = "image_projeto.png"
})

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