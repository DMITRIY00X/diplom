import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './app/App';
import elements from './elements.json';
import games from './games.json';
import { BrowserRouter } from 'react-router-dom';
import websites from "./websites.json";

let elem = elements.presentation;
let gamesCollection = games.gamesList;
let websitesCollection = websites.webSiteList;



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
    <div className="wrap">
      <App elem = {elem} games={gamesCollection} websites={websitesCollection}/>
    </div>
    </BrowserRouter>
  </React.StrictMode>
);


