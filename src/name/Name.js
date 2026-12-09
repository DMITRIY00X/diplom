// import photo from "./photo.jpg";
import "./Name.css";

function Name() {
const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Резюме Frontend.pdf';      // путь к файлу в папке public
    link.download = 'Резюме Frontend.pdf';   // имя, под которым скачается файл
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
    return (
        <div className="wrap">
            <div className="name-text">
                «Добро пожаловать на мой сайт! Здесь я делюсь тем, что по-настоящему люблю и в чём разбираюсь. Ты найдёшь полезные материалы, интересные подборки и идеи, которые помогут двигаться вперёд. Если что-то хочется обсудить или есть вопрос — я здесь. Спасибо, что заглянул!»
            </div>
            <div className="name-block">
                <button onClick={handleDownload}>Мое резюме</button>
            </div>
        </div>

    )
}

export default Name;