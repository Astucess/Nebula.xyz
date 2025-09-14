import { lazy, Suspense, useEffect } from "react";
import "./App.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import lenis from "./components/utils/scroll";
const CharacterModel = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));
import { LoadingProvider } from "./context/LoadingProvider";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  useEffect(() => {
    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value) {
        if (arguments.length) {
          lenis.scrollTo(value);
          return;
        }
        return lenis.scroll || 0;  // Correct current scroll position access
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
    });

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };

    // Attach listener
    lenis.on("scroll", onLenisScroll);

    ScrollTrigger.refresh();

    // Cleanup listener on unmount
    return () => {
      lenis.off("scroll", onLenisScroll);
    };
  }, []);

  return (
    <LoadingProvider>
      <Suspense fallback={<div>Loading...</div>}>
        <MainContainer>
          <Suspense fallback={<div>Loading Character...</div>}>
            <CharacterModel />
          </Suspense>
        </MainContainer>
      </Suspense>
    </LoadingProvider>
  );
};

export default App;
