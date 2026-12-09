import Name from "../name/Name";
import Main from "../main/Main";
import Projects from "../projects/Projects";
import AboutProjects from "../aboutProjects/AboutProjects";
import Contact from "../contact/Contact";
import Site from "../site/Site";

function MainPage({elem}) {
    return (
        <div>
            <Name />
            <Main />
            <Projects elem={elem} />
            <AboutProjects />
            <Contact />
            <Site />
        </div>
    )
}

export default MainPage;