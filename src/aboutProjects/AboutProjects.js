import "./AboutProjects.css";
import { useState } from "react";

function AboutProjects() {

    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="aboutProjects">
            <h2 onClick={()=> setIsOpen(!isOpen)}>Мини проекты</h2>
            <div className={`mini-projects ${isOpen ? 'open' : 'closed'}`}>
                <ul>
                    <li><a href="https://dmitriy00x.github.io/reproduction/exam.html" target="_blank">Репродукции</a></li>
                    <li><a href="https://dmitriy00x.github.io/photoChange/hometask_js_19.html" target="_blank">Смена картинок</a></li>
                    <li><a href="https://dmitriy00x.github.io/registration/hometask_js_22.html" target="_blank">Форма регистрации</a></li>
                    <li><a href="https://dmitriy00x.github.io/calculator/hometask_js_24.html" target="_blank">Калькулятор</a></li>
                </ul>
            </div>
        </div>
    )
}

export default AboutProjects;