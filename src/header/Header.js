import "./Header.css";
import { NavLink, useNavigate } from "react-router-dom";
import github from "./github_logo1.png";
import { useState } from "react";



function Header() {
    const navigate = useNavigate();
    let goBack = () => navigate('/');

    const [menuIsOpen, setMenuIsOpen] = useState(true);
    return (
        <div>
            <div className="header" >
                <div className="header-background">
                    <h1 onClick={goBack}>Мое портфолио</h1>
                    <div className="header-menu">
                        <button className="header-mobile-menu" onClick={() => setMenuIsOpen(!menuIsOpen)}>Меню</button>
                        <ul className={`header-menu ${menuIsOpen ? 'menuIsOpen' : 'menuIsClosed'}`}>
                            <li><NavLink to="/">Главная</NavLink></li>
                            <li><NavLink to="/games">Игры</NavLink></li>
                            <li><NavLink to="/site">Сайты</NavLink></li>
                            <li><NavLink to="/description">Описание проектов</NavLink></li>
                            <li><a href="https://github.com/DMITRIY00X/Frontend512" target="_blank"><img src={github} alt="" /></a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header;