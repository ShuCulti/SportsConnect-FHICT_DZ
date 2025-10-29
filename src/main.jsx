import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import './css/index.css'
import './css/styles.css'
import './css/Progress.css'
import './css/App.css'
import './css/MovingGridBackground.css'
import App from './App.jsx'
import MainPage from './Pages/HomePage.jsx'
import { EventsPage } from './Pages/SubPages.jsx'
import { SportsPage } from './Pages/SubPages.jsx'
import { NewsPage } from './Pages/SubPages.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App/>} />
        <Route path="/home" element={<MainPage/>}/>
        <Route path="/sports" element={<SportsPage/>}/>
        <Route path="/MorningBasketball1v1s" element={<MainPage/>}/>
        <Route path="/WeekendSoccerMatch" element={<MainPage/>}/>
        <Route path="/TennisDuosMatch" element={<MainPage/>}/>
        <Route path="/events" element={<EventsPage/>}/>
        <Route path="/channels/NYC-basketball" element={<MainPage/>}/>
        <Route path="/channels/marathon-training" element={<MainPage/>}/>
        <Route path="/channels/TennisClubElite" element={<MainPage/>}/>
        <Route path="/channels" element={<MainPage/>}/>
        <Route path="/news/NYC-basketball" element={<MainPage/>}/>
        <Route path="/news/New-Running-Track-Opens-at-Riverside-Park" element={<MainPage/>}/>
        <Route path="/news/Tennis-Pro-Tips:-Improving-Your-Backhand" element={<MainPage/>}/>
        <Route path="/news/Community-FC-League-Registration-Open" element={<MainPage/>}/>
        <Route path="/news" element={<NewsPage/>}/>
        <Route path="/map" element={<MainPage/>}/>
        <Route path="/courses" element={<MainPage/>}/>
        <Route path="/leaderboard" element={<MainPage/>}/>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
