import "./Footer.css";
import vk from "./iconVk.png";
import telegram from "./telegram.png";
import whatsapp from "./whatsapp.png";
import youtube from "./YouTube.png";
function Footer() {
    return (
        <div className="footer">
            <div className="footer-contacts">
                <p>Телефон: 8 900-00-00-00</p>
                <p>Email: diplom@mail.ru</p>
            </div>
            <div className="footer-icons">
                <div className="footer-iconsBlock">
                    <div><a href="https://vk.ru/" target="_blank"><img src={vk} alt="vk" /></a></div>
                    <div><a href="https://web.whatsapp.com/" target="_blank"><img src={whatsapp} alt="whatsapp" /></a></div>
                </div>

                <div className="footer-iconsBlock2">
                    <div><a href="https://web.telegram.org/" target="_blank"><img src={telegram} alt="telegram" /></a></div>
                    <div><a href="https://www.youtube.com/" target="_blank"><img src={youtube} alt="youtube" /></a></div>
                </div>

            </div>


            Челябинск - {new Date().getFullYear()}
        </div>
    )
}

export default Footer;