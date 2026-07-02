document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. PROCESADOR DE FORMULARIO DE CONTACTO ASÍNCRONO ---
    const contactForm = document.getElementById("agency-contact-form");
    const responseMessage = document.getElementById("form-response");
    const submitBtn = document.getElementById("submit-btn");

    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault(); 
            
            submitBtn.textContent = "Sending...";
            submitBtn.disabled = true;

            const nameInput = document.getElementById("name").value;
            const emailInput = document.getElementById("email").value;
            const messageInput = document.getElementById("message").value;

            // Vinculado directamente a tu buzón oficial
            const agencyEmail = "inspirabienestar560@gmail.com";

            try {
                const response = await fetch(`https://formsubmit.co/ajax/${agencyEmail}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({
                        Name: nameInput,
                        Email: emailInput,
                        Project_Details: messageInput
                    })
                });

                if (response.ok) {
                    responseMessage.className = "form-status-message success";
                    responseMessage.textContent = "Thank you! Your message was sent successfully. We'll reach out shortly.";
                    contactForm.reset(); 
                } else {
                    throw new Error();
                }
            } catch (error) {
                responseMessage.className = "form-status-message error";
                responseMessage.textContent = "Oops! Something went wrong. Please reach out via email or directly over WhatsApp.";
            } finally {
                submitBtn.textContent = "Send Message";
                submitBtn.disabled = false;
            }
        });
    }

    // --- 2. POP-UP DE INTENCIÓN DE SALIDA (EXIT-INTENT) ---
    const exitPopup = document.getElementById("exit-popup");
    const closePopupBtn = document.getElementById("close-popup");
    const popupAcceptBtn = document.getElementById("popup-accept");
    
    let popupShown = false;

    document.addEventListener("mouseleave", (e) => {
        if (e.clientY < 20 && !popupShown) {
            exitPopup.classList.add("show");
            popupShown = true; 
        }
    });

    if (closePopupBtn) {
        closePopupBtn.addEventListener("click", () => {
            exitPopup.classList.remove("show");
        });
    }

    if (popupAcceptBtn) {
        popupAcceptBtn.addEventListener("click", () => {
            exitPopup.classList.remove("show");
        });
    }

    window.addEventListener("click", (e) => {
        if (e.target === exitPopup) {
            exitPopup.classList.remove("show");
        }
    });
});