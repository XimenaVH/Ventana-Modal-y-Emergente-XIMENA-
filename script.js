document.addEventListener("DOMContentLoaded", () => {

  const modal_container = document.getElementById("modal_container");
  const modal_btn1 = document.getElementById("modal_btn1");
  const modal_btn2 = document.getElementById("modal_btn2");
  const videoURL = "https://www.youtube.com/watch?v=Co23P6vtVak&list=PLMe6owqLD6fTjnHz2JaGTMol913cVzGT9";

  
  const createModal = (title, style = "modal-aparecer") => {
    modal_container.innerHTML = `
      <div class="modal">
        <div class="modal-content ${style}">
          <h3>${title}</h3>
          <img class="modal-img" src="https://cdn-icons-png.flaticon.com/512/616/616408.png" alt="Perrito" style="width:100px; display:block; margin: 0 auto;">
          <p>¡Hola! Soy Ximena Vazquez Hernandez, Matrícula: 660109113. Bienvenid@!</p>
          <button class="modal-btn" id="video_btn">Ya viste el Eras Tour de Taylor Swift? ¡Velo!</button>
          <button class="modal-btn-closed" id="modal_btn_closed">x</button>
        </div>
      </div>
    `;

    // Mostrar el modal
    modal_container.classList.add('active');

    // Cerrar modal
    const modal = modal_container.querySelector(".modal");
    const closeBtn = document.getElementById("modal_btn_closed");
    
    modal.addEventListener("click", (e) => {
      if (e.target.classList.contains("modal")) {
        modal_container.classList.remove('active');
      }
    });

    closeBtn.addEventListener("click", () => {
      modal_container.classList.remove('active');
    });

    // Botón de video
    document.getElementById("video_btn").addEventListener("click", () => {
      window.open(videoURL, "_blank");
    });
  };

  // Crear modal emergente al cargar la página
  createModal("Modal Emergente");

  // Event listeners para los botones
  modal_btn1.addEventListener("click", () => createModal("Abrir modal 1", "modal-desdeArriba"));
  modal_btn2.addEventListener("click", () => createModal("Abrir modal 2", "modal-desdeAbajo"));

});