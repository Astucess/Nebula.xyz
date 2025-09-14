import "./styles/Work.css";
import WorkImage from "./WorkImage";

const Work = () => {
  return (
    <div className="work-section">
      <h2 className="title">
        My <span>Works</span>
      </h2>

      <div className="work-container">
        <div className="work-list">
          {/* Project 1 */}
          <div className="work-box">
            <div className="work-title">
              <h3>Astucess.xyz</h3>
              <div>
                <h4>Web Development</h4>
              </div>
            </div>
            <div className="work-info">
              <h4>Tools and Features</h4>
              <p>JavaScript, TypeScript, React, Three.js</p>
            </div>
            <WorkImage image="/Work/project-1.webp" alt="Astucess.xyz" />
          </div>

          {/* Project 2 */}
          <div className="work-box">
            <div className="work-title">
              <h3>Zanix Portfolio</h3>
              <div>
                <h4>UI/UX & Frontend</h4>
              </div>
            </div>
            <div className="work-info">
              <h4>Tools and Features</h4>
              <p>Next.js, Tailwind CSS, Framer Motion</p>
            </div>
            <WorkImage image="/Work/project-2.webp" alt="Zanix Portfolio" />
          </div>

          {/* Project 3 */}
          <div className="work-box">
            <div className="work-title">
              <h3>Portfolio</h3>
              <div>
                <h4>Full Stack</h4>
              </div>
            </div>
            <div className="work-info">
              <h4>Tools and Features</h4>
              <p>React, Node.js, Express.js, MySQL</p>
            </div>
            <WorkImage image="/Work/project-3.webp" alt="Portfolio" />
          </div>

          {/* Project 4 */}
          <div className="work-box">
            <div className="work-title">
              <h3>3D Showcase</h3>
              <div>
                <h4>Creative Design</h4>
              </div>
            </div>
            <div className="work-info">
              <h4>Tools and Features</h4>
              <p>Three.js, Blender, GSAP</p>
            </div>
            <WorkImage image="/Work/project-4.webp" alt="3D Showcase" />
          </div>

          {/* Project 5 */}
          <div className="work-box">
            <div className="work-title">
              <h3>Business Dashboard</h3>
              <div>
                <h4>Data Visualization</h4>
              </div>
            </div>
            <div className="work-info">
              <h4>Tools and Features</h4>
              <p>React, D3.js, Chart.js</p>
            </div>
            <WorkImage
              image="/Work/project-5.webp"
              alt="Business Dashboard"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
