import "./Projects.css"

const Projects = () => {
  return (
    <>
        <div className="projects" id="Projects">

            <div className="projectHeader">My Projects</div>

            <div className="projectsContainer">

                <div className="projectsContent">
                    
                    <div className="projectItems">
                        
                        <a href="http://localhost:5174/GSAP_Crimson/" className="projectItem">
                            <div className="projectOverlay">Bottle Animation</div>
                            <img src="/Bottle_Animation.png" alt="Bottle_Animation" />
                        </a>

                        <a href="http://localhost:5175/" className="projectItem">
                            <div className="projectOverlay">Cooking App</div>
                            <img src="/Cooking_App.png" alt="Cooking_App" />
                        </a>

                        <a href="http://localhost:5173/" className="projectItem">
                            <div className="projectOverlay">Spiderman Website</div>
                            <img src="/Spiderman_Website.png" alt="Spiderman_Website" />
                        </a>
                        
                    </div>

                </div>

            </div>

        </div>
    </>
  )
}

export default Projects