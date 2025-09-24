function openModal(id) {
  document.getElementById(id).style.display = "block";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

// Cerrar modal al hacer clic fuera del contenido
window.onclick = function(event) {
  const modals = document.getElementsByClassName('modal');
  for (let modal of modals) {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  }
}

function openModal2(id) {
  document.getElementById(id).style.display = "block";
}

function closeModal2(id) {
  document.getElementById(id).style.display = "none";
}

window.onclick = function(event) {
  const modals2 = document.getElementsByClassName('modal2');
  for (let m of modals2) {
    if (event.target === m) {
      m.style.display = "none";
    }
  }
}


