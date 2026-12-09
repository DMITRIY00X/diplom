import "./Main.css";
import office from "./office.png";
import { Link } from "react-router-dom";


function Main() {
    return (
        <div className="main">
            <div className="main-header">
                <img src={office} alt="office" />
            </div>
            <div className="main-aboutMe">
                <div className="main-aboutMe--text">
                    <h2>Обо мне</h2>
                    <h3>Меня зовут Дмитрий мне 31 год. Я родился и вырос в городе Челябинск</h3>
                    <p>ФИО:      Акулов Дмитрий Русланович</p>
                    <p>Почта:    test@mail.ru</p>
                    <p>Город:    Челябинск</p>
                </div>
                <div className="main-aboutMe--link">
                    <Link to="/info" className="main-btn">Информация обо мне</Link>
                </div>
            </div>
        </div>
    )
}

export default Main;