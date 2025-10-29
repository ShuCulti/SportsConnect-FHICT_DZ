import {Link, useLocation} from "react-router-dom";
import BasketballImageCard from "./ImageCard";
import { FootballImageCard, TennisImageCard, RunningImageCard, SwimmingImageCard, RugbyImageCard } from "./ImageCard";
import { ProgressSystem } from "../components/ProgressTracker";
import { AchievementBadge } from "../components/ProgressTracker";
import { EventsDiv, SportsNews } from "../components/PageFunctions";
import { TrendingChannel } from "../components/PageFunctions";
import { CoachesDiv } from "../components/PageFunctions";
import { HomeSupport } from "../components/PageFunctions";
import { useState } from "react";
import { useEffect, useRef } from 'react';




export default function MainPage(){
    const username = "Goated One"
    const images = [
    { image: "/Basketball.jpg", title: "Basketball", link: "/sports/basketball" },
    { image: "/Football.jpg", title: "Football", link: "/sports/football" },
    { image: "/Tennis.jpg", title: "Tennis", link: "/sports/tennis" },
    { image: "/Running.jpeg", title: "Running", link: "/sports/running" },
    { image: "/Swimming.webp", title: "Swimming", link: "/sports/swimming" },
    { image: "/Rugby.jpeg", title: "Rugby", link: "/sports/rugby" },
    ];
  
    return(
        <>
        <div className = "page" style={{height:2800, background: "linear-gradient(#0A0B10)"}}>
            <NavBar/>
            <div className="textbox">
                <nav className="">
                    <button className="sportsB">Sports</button>
                    <button className="eventsB">Events</button>
                    <button className="mapB">Map</button>
                    <button className="coursesB">Courses</button>
                    <button className="newsB">News</button>
                    <button className="LeaderboardB">Leaderboard</button>
                </nav>

                <div className= "MainRect"> 

                    <h1 style={{position: "absolute",top: "20px", left:"15px"}}>Hello {username}</h1>

                    <p style={{position: "absolute",top: "125px", left:"15px"}}> Ready to crush your fitness goals today? You have 3 events this week.</p>

                  <div className="DaysActiveB">
                     <label stlye={{position: "absolute", left: "10px"}}>12</label>
                        <p className="xsmalltext">Days Active</p>
                 </div>
                  <div className="EventsJoinedB">
                     <label stlye={{position: "absolute", left: "10px"}}>12</label>
                        <p className="xsmalltext">Events Joined</p>
                 </div>
                  <div className="SportsPlayedB">
                     <label stlye={{position: "absolute", left: "10px"}}>12</label>
                        <p className="xsmalltext">Sports Played</p>
                 </div>
                </div>
            </div>
                <div className="SportBox"> 
                <p className="kiessporttxt" >Choose Your Sport</p>
                    <input className="kiessportinput" style={{position: "absolute",top: "30px", left: "25px"}} type="text" placeholder="Search sports..." />
                    <button className="AllSports"><span>All Sports</span></button>
                    <button className="TeamSports">Team Sports</button>
                    <button className="Individual">Individual</button>
                    <button className="Trending">Trending</button>
                </div>
                     <BasketballImageCard key={images[0].link} {...images[0]} />
                     <FootballImageCard key={images[1].link} {...images[1]} />
                     <TennisImageCard key={images[2].link} {...images[2]} />
                     <RunningImageCard key={images[3].link} {...images[3]} />
                     <SwimmingImageCard key={images[4].link} {...images[4]} />
                     <RugbyImageCard key={images[5].link} {...images[5]} />


                <div className="ProgressBox">
                    <h5 className="progress-tab-align">Your Progress</h5>
                    <h4 className="progress-tab-align">From This Week</h4>
                    <p className="progress-tab-align"></p>
                    <ProgressSystem/>
                    <h3 className="RecentActivityH3">Recent Activity</h3>        
                </div>
                
                <EventsDiv/>
                <TrendingChannel/>
                <SportsNews/>
                <CoachesDiv/>
                <HomeSupport/>
        
        </div>
        </>
    )
}
//        <div style={{ height: '2000px', background: 'linear-gradient(blue, red)' }}>
//This tall div will force scrolling
        //</div>

function SportsChannel(){
    return(
        <>
        <div>
            <div>
                
            </div>
        </div>
        </>
    )
}

export function NavBar(){
    const location = useLocation();

    return(
        <nav className="navbar">
            <div className="nav-brand"><Link to="/home">Sportsy</Link></div>
                <ul className="nav-links">
                    <input type="text" className="textbox" placeholder="Search sports, events, coaches..."></input>

                    <li className={location.pathname === '/' ? 'active' : ''}>
                    <Link to="/sports">Sports</Link>
                    </li>
                    <li className={location.pathname === '/' ? 'active' : ''}>
                    <Link to="/events">Events</Link>
                    </li>
                    <li className={location.pathname === '/' ? 'active' : ''}>
                    <Link to="/map">Map</Link>
                    </li>
                    <li className={location.pathname === '/' ? 'active' : ''}>
                    <Link to="/courses">Courses</Link>
                    </li>
                    <li className={location.pathname === '/' ? 'active' : ''}>
                    <Link to="/news">News</Link>
                    </li>
                    <li className={location.pathname === '/' ? 'active' : ''}>
                    <Link to="/leaderboard">Leaderboard</Link>
                    </li>
                    <hr/>
                </ul>
        </nav>
    )
}





