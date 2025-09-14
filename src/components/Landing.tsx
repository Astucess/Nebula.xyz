import { PropsWithChildren, useEffect } from "react";
import Splitting from "splitting";
import "splitting/dist/splitting.css";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren<{}>) => {
  useEffect(() => {
    // Run Splitting.js on mount to split designated texts by characters
    Splitting();
  }, []);

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              ZANIX
              <br />
            </h1>
          </div>
          <div className="landing-info">
  <h3>A Creative</h3>
  <h2 className="uiux-designer-group">
    <div className="landing-h2-2" data-splitting="chars">UI/UX</div>
    <div className="landing-h2-info-1" data-splitting="chars">DESIGNER</div>
  </h2>
</div>

        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
