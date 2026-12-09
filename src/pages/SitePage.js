import { Link } from "react-router-dom";

function SitePage({ websites }) {
    return (
        <div>
            <div className="project-element-blocks" >
                {
                    Object.keys(websites).map((el, id) => {
                        return (
                            <div className="presentation" key={id}>
                                <a href={websites[el].link} target="_blank">
                                    <div className="name">
                                        <div style={{marginBottom: "10px"}}>
                                          {websites[el].name}  
                                        </div>
                                        <div>
                                            <img src={websites[el].photo} alt="" />
                                        </div>
                                    </div>
                                </a>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default SitePage;