// wallpaper.js - Night Skyline Portrait Wallpaper
const WALLPAPER_CONFIG = {
  imagePath: "./wallpaper.jpg",
  overlayOpacity: 0.25,
  enableParallax: true
};

// Compatibility export agar koi purana script WALLPAPER_DATA dhoondhe
const WALLPAPER_DATA = WALLPAPER_CONFIG.imagePath;

(function initWallpaper() {
  function applyWallpaper() {
    // Agar page mein pehle se #wallpaper-bg nahi hai toh create karein
    let bg = document.getElementById("wallpaper-bg");
    if (!bg) {
      bg = document.createElement("div");
      bg.id = "wallpaper-bg";
      document.body.prepend(bg);
    }

    Object.assign(bg.style, {
      position: "fixed",
      inset: "-15px",
      zIndex: "-1",
      backgroundImage: `linear-gradient(rgba(5, 10, 20, ${WALLPAPER_CONFIG.overlayOpacity}), rgba(5, 10, 20, ${WALLPAPER_CONFIG.overlayOpacity})), url('${WALLPAPER_CONFIG.imagePath}')`,
      backgroundSize: "cover",
      backgroundPosition: "center center",
      backgroundRepeat: "no-repeat",
      transition: "transform 0.15s ease-out",
      pointerEvents: "none"
    });

    // Subtle touch / tilt / pointer parallax effect
    if (WALLPAPER_CONFIG.enableParallax) {
      const moveBg = (xRatio, yRatio) => {
        const moveX = (xRatio - 0.5) * -18;
        const moveY = (yRatio - 0.5) * -18;
        bg.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) scale(1.03)`;
      };

      window.addEventListener("mousemove", (e) => {
        moveBg(e.clientX / window.innerWidth, e.clientY / window.innerHeight);
      });

      window.addEventListener("touchmove", (e) => {
        if (e.touches && e.touches[0]) {
          moveBg(
            e.touches[0].clientX / window.innerWidth,
            e.touches[0].clientY / window.innerHeight
          );
        }
      }, { passive: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyWallpaper);
  } else {
    applyWallpaper();
  }
})();
