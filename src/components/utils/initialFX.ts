import gsap from "gsap";
import Splitting from "splitting";
import "splitting/dist/splitting.css";

export function initialFX() {
  Splitting();

  // Hide UI/UX and DESIGNER blocks initially
  gsap.set([".landing-h2-2", ".landing-h2-info-1"], { opacity: 0, pointerEvents: "none" });

  // Animate FRONTEND chars, then UI/UX
  gsap.fromTo(
    ".landing-h2-1 .char",
    { opacity: 0, y: 80 },
    {
      opacity: 1,
      y: 0,
      duration: 1.2,
      stagger: 0.04,
      ease: "power3.inOut",
      delay: 0.4,
      onComplete: () => {
        // Show and animate UI/UX
        gsap.to(".landing-h2-2", { opacity: 1, pointerEvents: "auto", duration: 0.6 });
        gsap.fromTo(
          ".landing-h2-2 .char",
          { opacity: 0, y: 80 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.04,
            ease: "power3.inOut",
            delay: 0.1,
          }
        );
      }
    }
  );

  // Animate DEVELOPER chars, then DESIGNER
  gsap.fromTo(
    ".landing-h2-info .char",
    { opacity: 0, y: 80 },
    {
      opacity: 1,
      y: 0,
      duration: 1.2,
      stagger: 0.04,
      ease: "power3.inOut",
      delay: 0.4,
      onComplete: () => {
        // Show and animate DESIGNER
        gsap.to(".landing-h2-info-1", { opacity: 1, pointerEvents: "auto", duration: 0.6 });
        gsap.fromTo(
          ".landing-h2-info-1 .char",
          { opacity: 0, y: 80 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.04,
            ease: "power3.inOut",
            delay: 0.1,
          }
        );
      }
    }
  );
}
