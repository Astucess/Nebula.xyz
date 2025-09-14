import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import lenis from "./utils/scroll"; // Correct path from 'components/Navbar.tsx' to 'components/utils/scroll.ts'
import HoverLinks from "./HoverLinks";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  useEffect(() => {
    // Optional: Reset scroll position on mount
    lenis.scrollTo(0);

    // Add smooth scroll to navbar links
    const links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      elem.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          const targetId = (e.currentTarget as HTMLAnchorElement).getAttribute("data-href");
          if (targetId) {
            lenis.scrollTo(targetId, { offset: 0, duration: 1.2, easing: (t) => t * (2 - t) });
          }
        }
      });
    });

    // Handle resize: refresh GSAP ScrollTrigger and update Lenis
    const handleResize = () => {
      ScrollTrigger.refresh();
      lenis.update();
    };
    window.addEventListener("resize", handleResize);

    // Cleanup listeners on unmount
    return () => {
      links.forEach((elem) => {
        elem.removeEventListener("click", () => {});
      });
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          Zanix
        </a>
        <a
          href="mailto:zanixdevv@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          zanixdevv@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>
      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
