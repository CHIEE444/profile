const img = document.getElementById("profileImg");
const btnFoto = document.getElementById("btnFoto");
if (btnFoto) {
  let fotoAktif = true;
  btnFoto.onclick = () => {
    img.src = fotoAktif ? "foto-1.jpg" : "foto-2.jpg";
    fotoAktif = !fotoAktif;
  };
}

const btnTema = document.getElementById("btnTema");
if (btnTema) {
  btnTema.onclick = () => {
    document.body.classList.toggle();
  };
}
