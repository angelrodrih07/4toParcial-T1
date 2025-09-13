
const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const downloadBtn = document.getElementById("downloadBtn");
const ctx = canvas.getContext("2d");


navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => {
    video.srcObject = stream;
  })
  .catch(err => console.error("Error al acceder a la cámara:", err));


const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.lang = "es-ES";
recognition.continuous = true;
recognition.interimResults = false;

recognition.onresult = (event) => {
  const texto = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
  console.log("Reconocido:", texto);

  if (texto.includes("foto")) {
    tomarFoto();
  }
};

recognition.start();


function tomarFoto() {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  
  downloadBtn.disabled = false;
}


downloadBtn.addEventListener("click", () => {
  const enlace = document.createElement("a");
  enlace.href = canvas.toDataURL("image/png");
  enlace.download = "captura.png";
  enlace.click();
});
