const card = document.getElementById("holoCard");
      const sheen = document.getElementById("holoSheen");
      const stage = card.parentElement;
      const progress = document.getElementById("scrollProgress");
      const toggle = document.querySelector(".nav-toggle");
      const mobileNav = document.getElementById("mobileNav");

      function resetCard() {
        card.style.transform = "rotateX(0deg) rotateY(0deg)";
        sheen.style.setProperty("--mx", "50%");
        sheen.style.setProperty("--my", "50%");
      }

      function handleMove(x, y) {
        const r = stage.getBoundingClientRect();
        const px = (x - r.left) / r.width;
        const py = (y - r.top) / r.height;
        const rotY = (px - 0.5) * 22;
        const rotX = (0.5 - py) * 22;
        card.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        sheen.style.setProperty("--mx", px * 100 + "%");
        sheen.style.setProperty("--my", py * 100 + "%");
      }

      const onMouseMove = (e) => handleMove(e.clientX, e.clientY);
      const onTouchMove = (e) => {
        const t = e.touches[0];
        if (t) handleMove(t.clientX, t.clientY);
      };

      stage.addEventListener("mousemove", onMouseMove);
      stage.addEventListener("mouseleave", resetCard);
      stage.addEventListener("touchmove", onTouchMove, { passive: true });

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      );
      if (reducedMotion.matches) {
        stage.removeEventListener("mousemove", onMouseMove);
        stage.removeEventListener("touchmove", onTouchMove);
        resetCard();
      }

      function updateProgress() {
        const scrollTop = window.scrollY;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
        progress.style.width = `${Math.min(ratio, 100)}%`;
      }

      window.addEventListener("scroll", updateProgress, { passive: true });
      window.addEventListener("resize", updateProgress);
      updateProgress();

      toggle?.addEventListener("click", () => {
        mobileNav.classList.toggle("open");
      });

      mobileNav?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () =>
          mobileNav.classList.remove("open"),
        );
      });
