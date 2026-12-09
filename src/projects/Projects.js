
import "./Projects.css";
import "./appicon.png";
// import { Link } from "react-router-dom";


function Projects(props) {
    let { elem } = props;
    return (
        <div className="projects">
            <h2>Мои проекты</h2>
            <div className="project-blocks">
                <div className="project-element-blocks" >
                    {
                        Object.keys(elem).map((el, id) => {
                            return (
                                <div className="presentation" key={id} >
                                    <a href={elem[el].link} target="_blank">
                                        <div className="name" >
                                            <div style={{marginBottom: "10px"}}>
                                               {elem[el].name} 
                                            </div>
                                            <div>
                                                <img src={elem[el].photo} alt="" />
                                            </div>
                                        </div>
                                    </a>
                                </div>
                            )
                        })
                    }
                </div>
            </div>

        </div >
    )
}

export default Projects;