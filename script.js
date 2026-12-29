document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile Menu Toggle
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const isHidden = mobileMenu.classList.toggle("hidden");
      navToggle.setAttribute("aria-expanded", String(!isHidden));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Click-to-Copy Address with Toast Notification
  const copyBtn = document.getElementById("copyAddressBtn");
  const hotelAddress = document.getElementById("hotelAddress");
  const toast = document.getElementById("toast");
  let toastTimer;

  if (copyBtn && hotelAddress && toast) {
    copyBtn.addEventListener("click", async () => {
      const text = hotelAddress.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      toast.classList.remove("hidden");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.add("hidden"), 2200);
    });
  }

  // Cookie Consent Banner (localStorage)
  const cookieBanner = document.getElementById("cookieBanner");
  const acceptCookies = document.getElementById("acceptCookies");
  const essentialCookies = document.getElementById("essentialCookies");
  const consentKey = "hotel_ashok_cookie_consent";

  if (cookieBanner && !localStorage.getItem(consentKey)) {
    cookieBanner.classList.remove("hidden");
  }

  const saveConsent = (value) => {
    localStorage.setItem(consentKey, value);
    cookieBanner?.classList.add("hidden");
  };

  acceptCookies?.addEventListener("click", () => saveConsent("all"));
  essentialCookies?.addEventListener("click", () => saveConsent("essential"));

  // Modal Content for Ratlam Travel & Stay Guide
  const modalData = {
    places: {
      eyebrow: "Ratlam Travel Guide",
      title: "Best Places to Visit in & Around Ratlam",
      body: `
        <p><strong>Top 3 (If You Have One Day):</strong></p>
        <p><strong>1. Kedareshwar Temple &amp; Waterfall, Sailana:</strong> A Shiva temple set in a scenic valley about 22 km from Ratlam.</p>
        <p><strong>2. Cactus Garden, Sailana:</strong> A unique botanical garden with rare cactus species (~21 km from the city).</p>
        <p><strong>3. Mahalaxmi Temple, Ratlam:</strong> Famous city temple, especially during Diwali.</p>
        <p><strong>Also in Top 5 &amp; Top 10:</strong> Kharamaur Bird Sanctuary, Dholawad Dam, Bilpakeshwara Temple, Bibrod Tirth, Kalika Mata Temple, Nageshwar Parshwanath Jain Tirth (Alote), and Ganga Sagar Lake.</p>
        <p><a href="./blog/places-to-visit-in-ratlam.html" class="text-[#B8521A] font-semibold underline">Read the full Top 10 Sightseeing Guide &rarr;</a></p>
      `
    },
    stay: {
      eyebrow: "Traveler Tips",
      title: "Overnight Stays Near Ratlam Junction",
      body: `
        <p>Arriving at Ratlam Junction late at night or early in the morning? Choosing a stay on <strong>Station Road</strong> saves travel time and hassle.</p>
        <p>At <strong>Hotel Ashok (21/2, Station Road, Ratlam, Madhya Pradesh 457001)</strong>, our reception operates 24x7 with clean AC and Non-AC rooms, hot water, and power backup. Plenty of food &amp; dining options are available nearby.</p>
      `
    },
    itinerary: {
      eyebrow: "1-Day Itinerary",
      title: "1-Day Ratlam Itinerary for Rail Travelers",
      body: `
        <p><strong>8:00 AM:</strong> Freshen up at Hotel Ashok on Station Road and grab breakfast nearby before heading out.</p>
        <p><strong>9:30 AM:</strong> Hire an auto or cab to visit Sailana Cactus Garden and Kedareshwar Temple.</p>
        <p><strong>1:30 PM:</strong> Return to Station Road for lunch and a relaxing afternoon rest in an AC room.</p>
        <p><strong>4:30 PM:</strong> Explore Chandni Chowk for Ratlam's famous gold jewelry and fresh Ratlami Sev packets to take home.</p>
        <p><strong>8:00 PM:</strong> Head to Ratlam Junction—just a 2-minute walk away—for your onward train.</p>
      `
    },
    markets: {
      eyebrow: "Local Heritage",
      title: "Why Ratlam's Markets Are Famous Across India",
      body: `
        <p>Ratlam is nationally known for its three iconic specialties: <strong>Sev, Saree, and Sona (Gold)</strong>.</p>
        <p><strong>GI-Tagged Ratlami Sev:</strong> Spiced with clove (laung), black pepper, and ajwain for a distinct aroma and crispness.</p>
        <p>Visitors often shop around Station Road and Chandni Chowk before boarding their trains from Ratlam Junction.</p>
      `
    }
  };

  const modal = document.getElementById("infoModal");
  const modalEyebrow = document.getElementById("modalEyebrow");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const closeModal = document.getElementById("closeModal");

  const openModal = (key) => {
    const item = modalData[key];
    if (!item || !modal) return;
    modalEyebrow.textContent = item.eyebrow;
    modalTitle.textContent = item.title;
    modalBody.innerHTML = item.body;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  };

  const hideModal = () => {
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  };

  document.querySelectorAll(".read-guide").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-article")));
  });

  closeModal?.addEventListener("click", hideModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) hideModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hideModal();
  });

  // --- Lightweight 60fps Scroll Animations (#1 Progress Bar, #2 Safe Card Glide, #3 Sticker Parallax) ---
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollProgress = document.getElementById("scrollProgress");
  const stickers = Array.from(document.querySelectorAll(".paper-sticker"));

  // #2 Safe Staggered Card Glide (transform-only, opacity always 1)
  const glideCards = document.querySelectorAll("#rooms article, #guide article, #reviews article");
  if (!prefersReducedMotion && "IntersectionObserver" in window && glideCards.length) {
    glideCards.forEach((card, idx) => {
      card.classList.add("glide-card", "glide-pending");
      card.style.transitionDelay = `${(idx % 3) * 80}ms`;
    });

    const glideObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("glide-pending");
            entry.target.classList.add("glide-in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    glideCards.forEach((card) => glideObserver.observe(card));
  }

  // #1 Scroll Progress Hairline & #3 Tactile Sticker Parallax Tilt (rAF 60fps)
  let ticking = false;
  const updateOnScroll = () => {
    ticking = false;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (scrollProgress && docHeight > 0) {
      const progress = Math.min(1, Math.max(0, scrollTop / docHeight));
      scrollProgress.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (!prefersReducedMotion && stickers.length) {
      const vh = window.innerHeight || 800;
      stickers.forEach((sticker, i) => {
        if (sticker.matches(":hover")) return;
        const rect = sticker.getBoundingClientRect();
        if (rect.bottom < -60 || rect.top > vh + 60) return;
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const shiftY = Math.max(-8, Math.min(8, centerOffset * -14));
        const baseTilt = i % 2 === 0 ? -3 : 3;
        const tilt = baseTilt + centerOffset * (i % 2 === 0 ? -2 : 2);
        sticker.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg)`;
      });
    }
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateOnScroll();
});
