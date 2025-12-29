document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById("image-modal");
    const modalImg = document.getElementById("full-image");
    const captionText = document.getElementById("caption");
    const closeModal = document.querySelector(".close-modal");

   document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const title = this.querySelector('h3').innerText;
            const description = this.querySelector('p').innerText; 
            
            modal.style.display = "flex";
            modal.style.flexDirection = "column";
            modal.style.justifyContent = "center";
            modalImg.src = img.src;

            captionText.innerHTML = `
                <h3 style="color: #ffd700; margin-bottom: 10px;">${title}</h3>
                <p style="font-size: 1.1rem; opacity: 0.9; max-width: 600px; margin: 0 auto;">${description}</p>
            `;
        });
    });

    closeModal.onclick = function() {
        modal.style.display = "none";
    }

    modal.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    }
});