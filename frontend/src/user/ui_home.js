const popupAd = document.getElementById('popup-ad');
        const closePopupButton = document.getElementById('close-popup');

        // Show popup on first visit
        if (!sessionStorage.getItem('visited')) {
            popupAd.classList.remove('opacity-0', 'pointer-events-none');
            popupAd.querySelector('div').classList.remove('scale-95');
            sessionStorage.setItem('visited', 'true');
        } else {
            popupAd.classList.add('opacity-0', 'pointer-events-none');
        }

        // Close popup
        closePopupButton.addEventListener('click', () => {
            popupAd.classList.add('opacity-0');
            popupAd.querySelector('div').classList.add('scale-95');
            setTimeout(() => {
                popupAd.classList.add('pointer-events-none');
            }, 300);
        });

        // Close popup when clicking outside
        popupAd.addEventListener('click', (e) => {
            if (e.target === popupAd) {
                closePopupButton.click();
            }
        });

        document.getElementById("loginBtn").addEventListener("click", function () {
            window.location.href = "login.html";
        });

        // Explore Menu
        document.getElementById("ExploreMenuBtn").addEventListener("click", function () {
            window.location.href = "menu_page.html";
        });
