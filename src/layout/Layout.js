import { NavLink, Outlet } from "react-router-dom";
import Header from "../header/Header";
import Footer from "../footer/Footer";
function Layout() {

    return (
        <>
            <Header />
            <main className="content">
                <Outlet />
            </main>
            <Footer />
        </>
    )
    // return (
    //     <div>
    //         <ul>
    //             <li><NavLink to="/">Главная</NavLink></li>
    //             <li><NavLink to="/games">Игры</NavLink></li>
    //             <li><NavLink to="/site">Сайты</NavLink></li>
    //             <li><NavLink to="/description">Описание проектов</NavLink></li>
    //         </ul>
    //         <Outlet/>

    //     </div>
    // )
}

export default Layout;