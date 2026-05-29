const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const galeria = document.getElementById("galeria");

const btnIniciar = document.getElementById("btnIniciar");
const btnFoto = document.getElementById("btnFoto");
const btnDownloadTodas = document.getElementById("btnDownloadTodas");

let stream;
let contadorFotos = 1;


let localizacaoAtual = "Obtendo localização...";



fetch("http://ip-api.com/json/")
    .then(response => response.json())
    .then(data => {

        console.log(data);

        localizacaoAtual =
            `${data.city}
            Lat: ${data.lat} | Lon: ${data.lon}`;

    })
    .catch(error => {

        console.log("Erro ao obter localização:", error);

        localizacaoAtual = "Localização não disponível";

    });


btnIniciar.addEventListener("click", async () => {

    try {

        stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false
        });

        video.srcObject = stream;

    } catch (erro) {

        alert("Erro ao acessar câmera!");

        console.log(erro);

    }

});


btnFoto.addEventListener("click", () => {

    if (!video.srcObject) {

        alert("Inicie a câmera primeiro!");
        return;

    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const contexto = canvas.getContext("2d");


    contexto.drawImage(video, 0, 0, canvas.width, canvas.height);

    
    contexto.fillStyle = "rgba(0,0,0,0.6)";
    contexto.fillRect(
        10,
        canvas.height - 60,
        canvas.width - 20,
        50
    );

  
    contexto.fillStyle = "white";
    contexto.font = "25px Arial";

    contexto.fillText(
        localizacaoAtual,
        20,
        canvas.height - 25
    );

   
    const imagemData = canvas.toDataURL("image/png");

    adicionarFoto(imagemData);

});


function adicionarFoto(src) {

    const container = document.createElement("div");
    container.classList.add("foto-container");

    const img = document.createElement("img");
    img.src = src;


    const botoes = document.createElement("div");
    botoes.classList.add("botoes-foto");

    const btnDownload = document.createElement("button");

    btnDownload.textContent = "Download";
    btnDownload.classList.add("btn-download");

    btnDownload.addEventListener("click", () => {

        baixarImagem(src, `foto_${contadorFotos}.png`);

    });

    const btnRemover = document.createElement("button");

    btnRemover.textContent = "Remover";
    btnRemover.classList.add("btn-remover");

    btnRemover.addEventListener("click", () => {

        container.remove();

    });

   
    botoes.appendChild(btnDownload);
    botoes.appendChild(btnRemover);

    container.appendChild(img);
    container.appendChild(botoes);

    galeria.appendChild(container);

    contadorFotos++;

}

function baixarImagem(src, nomeArquivo) {

    const link = document.createElement("a");

    link.href = src;
    link.download = nomeArquivo;

    link.click();

}


btnDownloadTodas.addEventListener("click", () => {

    const imagens = galeria.querySelectorAll("img");

    if (imagens.length === 0) {

        alert("Nenhuma foto para baixar!");
        return;

    }

    imagens.forEach((img, index) => {

        setTimeout(() => {

            baixarImagem(
                img.src,
                `foto_${index + 1}.png`
            );

        }, index * 500);

    });

});

