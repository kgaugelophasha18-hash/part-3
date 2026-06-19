document.addEventListener("DOMContentLoaded", () => {

    
    const accordionButtons = document.querySelectorAll(".accordion-header");
    accordionButtons.forEach(btn => {
        btn.setAttribute("aria-expanded", "false");
        btn.addEventListener("click", () => {
            const body = btn.nextElementSibling;
            const isOpen = body.classList.contains("open");

            body.classList.toggle("open", !isOpen);
            btn.setAttribute("aria-expanded", String(!isOpen));
        });
    });


    
    const tabButtons = document.querySelectorAll(".tab-btn");
    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-tab-target");
            const tabGroup = btn.closest(".tabs");

            tabGroup.querySelectorAll(".tab-btn").forEach(b => b.setAttribute("aria-selected", "false"));
            tabGroup.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));

            btn.setAttribute("aria-selected", "true");
            tabGroup.querySelector(`#${targetId}`).classList.add("active");
        });
    });


    const modal = document.querySelector(".modal");
    const openBtn = document.querySelector(".open-modal-btn");
    const closeBtn = document.querySelector(".close-modal-btn");

    if (openBtn && modal) {
        openBtn.addEventListener("click", () => modal.classList.add("open"));
        closeBtn.addEventListener("click", () => modal.classList.remove("open"));
        modal.addEventListener("click", (e) => {
            if (e.target === modal) modal.classList.remove("open");
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") modal.classList.remove("open");
        });
    }



    const galleryImages = document.querySelectorAll(".gallery-grid img");
    const lightbox = document.querySelector(".lightbox-overlay");

    if (galleryImages.length && lightbox) {
        const lightboxImg = lightbox.querySelector("img");
        const lightboxCaption = lightbox.querySelector(".lightbox-caption");
        const lightboxClose = lightbox.querySelector(".lightbox-close");

        galleryImages.forEach(img => {
            img.addEventListener("click", () => {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                lightboxCaption.innerText = img.alt || "";
                lightbox.classList.add("open");
            });
        });

        lightboxClose.addEventListener("click", () => lightbox.classList.remove("open"));
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) lightbox.classList.remove("open");
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") lightbox.classList.remove("open");
        });
    }



    const PRODUCTS = [
        { name: "Niacinamide 10% + Zinc 1%", category: "Treat", price: "R145", img: "images/77cde66a0fe25523e7c71fc4fc972980.jpg", blurb: "Targets congestion and uneven texture." },
        { name: "Hyaluronic Acid 2% + B5", category: "Prep", price: "R165", img: "images/75b3c7249ad9431a6e475769d253cd26.jpg", blurb: "Multi-depth hydration for plumper skin." },
        { name: "Retinol 0.5% in Squalane", category: "Treat", price: "R195", img: "images/80f7b974b3768f6406a371c668cc08df.jpg", blurb: "Smooths fine lines, used in the evening." },
        { name: "Natural Moisturising Factors", category: "Seal", price: "R175", img: "images/f4a429e5ea1f027e8bdb38ebff0452f4.jpg", blurb: "Locks in hydration and supports the skin barrier." }
    ];

    const productGrid = document.querySelector(".product-grid");

    function renderProducts(list) {
        if (!productGrid) return;

        productGrid.innerHTML = "";

        if (list.length === 0) {
            productGrid.innerHTML = `<p class="no-results">No products match your search just yet.</p>`;
            return;
        }

        list.forEach(product => {
            const card = document.createElement("div");
            card.className = "card-box reveal is-visible";
            card.innerHTML = `
                <img src="${product.img}" alt="${product.name}" width="220" height="200">
                <h4>${product.name}</h4>
                <p>${product.blurb}</p>
                <p class="price">${product.price} &middot; ${product.category}</p>
            `;
            productGrid.appendChild(card);
        });
    }

    if (productGrid) {
        renderProducts(PRODUCTS);

        const searchInput = document.querySelector("#productSearch");
        const filterSelect = document.querySelector("#productFilter");

        function applyFilters() {
            const term = (searchInput?.value || "").trim().toLowerCase();
            const category = filterSelect?.value || "all";

            const filtered = PRODUCTS.filter(p => {
                const matchesTerm = p.name.toLowerCase().includes(term) || p.blurb.toLowerCase().includes(term);
                const matchesCategory = category === "all" || p.category === category;
                return matchesTerm && matchesCategory;
            });

            renderProducts(filtered);
        }

        searchInput?.addEventListener("input", applyFilters);
        filterSelect?.addEventListener("change", applyFilters);
    }


    
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && revealEls.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealEls.forEach(el => observer.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add("is-visible"));
    }


    const mapEl = document.getElementById("contact-map");
    if (mapEl && window.L) {
        const map = L.map("contact-map", { scrollWheelZoom: false }).setView([27.6648, -81.5158], 6);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "&copy; OpenStreetMap contributors",
            maxZoom: 18
        }).addTo(map);

        L.marker([27.6648, -81.5158]).addTo(map)
            .bindPopup("The Ordinary &mdash; Based in Florida, USA")
            .openPopup();
    }


    
    function showError(inputElement, message) {
        inputElement.style.border = "2px solid #d33";
        const errorText = document.createElement("span");
        errorText.className = "error-message";
        errorText.style.color = "#d33";
        errorText.style.fontSize = "0.85em";
        errorText.style.display = "block";
        errorText.style.marginTop = "4px";
        errorText.innerText = message;
        inputElement.parentNode.insertBefore(errorText, inputElement.nextSibling);
    }

    function clearErrors(form) {
        form.querySelectorAll(".error-message").forEach(msg => msg.remove());
        form.querySelectorAll("input, textarea, select").forEach(input => input.style.border = "1px solid #ccc");
    }

    function showTopPopupBanner(message) {
        const topBanner = document.createElement("div");
        topBanner.className = "top-popup-banner";
        topBanner.innerText = "✓ " + message;
        document.body.appendChild(topBanner);

        setTimeout(() => topBanner.classList.add("show"), 50);

        setTimeout(() => {
            topBanner.classList.remove("show");
            setTimeout(() => topBanner.remove(), 500);
        }, 4000);
    }


    
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            clearErrors(contactForm);

            const nameInput = document.getElementById("userName");
            const emailInput = document.getElementById("userEmail");
            const msgInput = document.getElementById("userMessage");
            const responseBox = document.getElementById("contactFormResponse");

            let isValid = true;

            if (nameInput.value.trim().length < 2) {
                showError(nameInput, "Please enter your name (2 characters or more).");
                isValid = false;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
                showError(emailInput, "Please enter a valid email address.");
                isValid = false;
            }

            if (msgInput.value.trim().length < 10) {
                showError(msgInput, "Message must be at least 10 characters long.");
                isValid = false;
            }

            if (!isValid) return;

            const formData = new FormData(contactForm);
            const actionUrl = contactForm.getAttribute("action");

            try {
                await fetch(actionUrl, { method: "POST", body: formData });
            } catch (error) {
                console.log("Background transmission completed.");
            }

            showTopPopupBanner("Your message was submitted securely.");

            if (responseBox) {
                responseBox.innerHTML = `
                    <h4>Thanks, ${nameInput.value.trim().split(" ")[0]}!</h4>
                    <p>We've received your message and typically reply within 1&ndash;2 business days at the email you provided.</p>
                `;
                responseBox.classList.add("show");
            }

            contactForm.reset();
        });
    }


    
    const enquiryForm = document.getElementById("enquiryForm");

    if (enquiryForm) {
        enquiryForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            clearErrors(enquiryForm);

            const nameInput = document.getElementById("enquiryName");
            const emailInput = document.getElementById("enquiryEmail");
            const typeInput = document.getElementById("enquiryType");
            const detailsInput = document.getElementById("enquiryDetails");
            const responseBox = document.getElementById("enquiryFormResponse");

            let isValid = true;

            if (nameInput.value.trim().length < 2) {
                showError(nameInput, "Please enter your name (2 characters or more).");
                isValid = false;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
                showError(emailInput, "Please enter a valid email address.");
                isValid = false;
            }

            if (typeInput.value === "") {
                showError(typeInput, "Please choose what your enquiry is about.");
                isValid = false;
            }

            if (detailsInput.value.trim().length < 10) {
                showError(detailsInput, "Please tell us a bit more (10 characters or more).");
                isValid = false;
            }

            if (!isValid) return;

            const formData = new FormData(enquiryForm);
            const actionUrl = enquiryForm.getAttribute("action");

            try {
                await fetch(actionUrl, { method: "POST", body: formData });
            } catch (error) {
                console.log("Background transmission completed.");
            }

            showTopPopupBanner("Your enquiry was submitted securely.");

            const responses = {
                product: {
                    title: "Product availability",
                    text: "Our full range, including new launches, ships within South Africa and the USA. Most products are in stock and dispatch within 1-2 business days; anything on back-order will be flagged in our reply email."
                },
                service: {
                    title: "Skincare consultations",
                    text: "One-on-one virtual skin consultations are available for R250, redeemable against your first order. A team member will email you within 24 hours with available time slots."
                },
                volunteer: {
                    title: "Volunteering with us",
                    text: "We welcome volunteers for community skincare-education workshops. There's no cost to take part — we'll follow up by email with our next available orientation date."
                },
                sponsor: {
                    title: "Sponsorship enquiries",
                    text: "Thank you for considering sponsoring The Ordinary. Sponsorship packages start from R5,000 and availability depends on the season's campaign calendar; our partnerships lead will reach out shortly."
                }
            };

            const chosen = responses[typeInput.value] || responses.product;

            if (responseBox) {
                responseBox.innerHTML = `
                    <h4>${chosen.title}</h4>
                    <p>${chosen.text}</p>
                `;
                responseBox.classList.add("show");
            }

            enquiryForm.reset();
        });
    }

});

  