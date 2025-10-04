// Troca de cor dos vestidos
const buttons = document.querySelectorAll("#image-picker li");
const image = document.querySelector("#product-image");

buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        // Remove a seleção de todos
        buttons.forEach(b => b.querySelector(".color").classList.remove("selected"));

        const button = e.target.closest("li");
        const id = button.getAttribute("id");

        // Marca o botão selecionado
        button.querySelector(".color").classList.add("selected");

        // Troca a imagem
        image.classList.add("changing");
        image.setAttribute("src", `img/vestido_${id}.jpeg`);
        setTimeout(() => image.classList.remove("changing"), 500);
    });
});

// Simulação da compra
const buyButtons = document.querySelectorAll(".buy-btn");
const messageBox = document.querySelector("#purchase-message");
const messageText = document.querySelector("#purchase-text");
const closeMessage = document.querySelector("#close-message");

// Link do Maps da Casa Lar
const mapsLink = "https://www.google.com/maps/place/Casa+Lar+Luz+do+Caminho/@-27.445358,-48.3888393,15z/data=!4m6!3m5!1s0x9527421cf6552129:0x9fa1faef8ca73d5a!8m2!3d-27.4405033!4d-48.4114906!16s%2Fg%2F11f40yvgss?entry=ttu&g_ep=EgoyMDI1MTAwMS4wIKXMDSoASAFQAw%3D%3D";

buyButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();

        // Pega o nome e preço do produto
        const productName = btn.parentElement.querySelector("h3")
            ? btn.parentElement.querySelector("h3").innerText
            : "Produto em destaque";
        const productPrice = btn.parentElement.querySelector(".price")
            ? btn.parentElement.querySelector(".price").innerText
            : "Preço não disponível";

        // Mostra mensagem com o link para o Maps
        messageText.innerHTML = `Você simulou a compra de "<strong>${productName}</strong>" por <strong>${productPrice}</strong>.<br>
        Retire o item pessoalmente na Casa Lar Luz do Caminho: 
        <a href="${mapsLink}" target="_blank">Ver no Maps</a>.`;

        messageBox.classList.add("show");
    });
});

// Fecha a mensagem
closeMessage.addEventListener("click", () => {
    messageBox.classList.remove("show");
});