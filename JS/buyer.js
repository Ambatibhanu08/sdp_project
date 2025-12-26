document.addEventListener("DOMContentLoaded", () => {
    const cartButtons = document.querySelectorAll(".product-card button");
    const cartCountDisplay = document.createElement("div");

   
    cartCountDisplay.id = "cart-count";
    cartCountDisplay.textContent = "🛒 0";
    cartCountDisplay.style.position = "fixed";
    cartCountDisplay.style.top = "15px";
    cartCountDisplay.style.right = "20px";
    cartCountDisplay.style.backgroundColor = "#D4AF37";
    cartCountDisplay.style.color = "black";
    cartCountDisplay.style.padding = "8px 12px";
    cartCountDisplay.style.borderRadius = "20px";
    cartCountDisplay.style.fontWeight = "bold";
    cartCountDisplay.style.boxShadow = "0 0 10px rgba(0,0,0,0.3)";
    document.body.appendChild(cartCountDisplay);

    let cartCount = 0;

    
    cartButtons.forEach((button) => {
        button.addEventListener("click", (event) => {
            const productCard = event.target.closest(".product-card");
            const productName = productCard.querySelector("h4").textContent;

            cartCount++;
            cartCountDisplay.textContent = `🛒 ${cartCount}`;

            // Visual feedback animation
            productCard.style.transform = "scale(1.05)";
            productCard.style.transition = "transform 0.3s ease";
            setTimeout(() => {
                productCard.style.transform = "scale(1)";
            }, 300);

          
            showPopup(`${productName} added to cart!`);
        });
    });

  
    const navLinks = document.querySelectorAll("nav a[href^='#']");
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = link.getAttribute("href").substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
});


function showPopup(message) {
    const popup = document.createElement("div");
    popup.textContent = message;
    popup.style.position = "fixed";
    popup.style.bottom = "30px";
    popup.style.left = "50%";
    popup.style.transform = "translateX(-50%)";
    popup.style.backgroundColor = "#D4AF37";
    popup.style.color = "black";
    popup.style.padding = "10px 20px";
    popup.style.borderRadius = "8px";
    popup.style.boxShadow = "0 0 10px rgba(0,0,0,0.4)";
    popup.style.fontWeight = "bold";
    popup.style.zIndex = "1000";
    document.body.appendChild(popup);

    setTimeout(() => {
        popup.remove();
    }, 2000);
}