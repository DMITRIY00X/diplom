

function GamesPage({ games }) {
    return (
        <div className="gamesPage">
            <div className="project-element-blocks" >
                {
                    Object.keys(games).map((el, id) => {
                        return (
                            <div className="presentation" key={id}>
                                <a href={games[el].link} target="_blank">
                                    <div className="name">
                                        <div style={{marginBottom: "10px"}}>
                                         {games[el].name}   
                                        </div>
                                        <div>
                                            <img src={games[el].photo} alt="" />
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

export default GamesPage;