import './App.css';
import { Routes, Route } from 'react-router-dom';
import Layout from '../layout/Layout';
import DescriptionPage from '../pages/DescriptionPage';
import SitePage from '../pages/SitePage';
import GamesPage from '../pages/GamesPage';
import MainPage from '../pages/MainPage';
import AboutMe from '../pages/AboutMe';


// import { Routes, Route } from 'react-router-dom';
// import DescriptionPage from '../pages/DescriptionPage';
// import GamesPage from '../pages/GamesPage';
// import MainPage from '../pages/MainPage';
// import SitePage from '../pages/SitePage';




function App(props) {
  let { elem, games, websites } = props;
  return (
    <div className="App">

      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<MainPage elem={elem} />} />
          <Route path="/games" element={<GamesPage games={games} />} />
          <Route path="/site" element={<SitePage websites={websites} />} />
          <Route path="/description" element={<DescriptionPage />} />
          <Route path='/info' element={<AboutMe />} />
        </Route>
      </Routes>
      {/* <Header />
      <Name />
      <Main />
      <Projects elem={elem} />
      <AboutProjects />
      <Contact />
      <Site />
      <Footer /> */}
    </div>
  );
}

export default App;
