import {NavBar} from "./HomePage.jsx"
import { Link, useLocation } from "react-router-dom"
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EventsPageImage1 } from "./ImageCard.jsx";
import { EventsPageImage2 } from "./ImageCard.jsx";
import { EventsPageImage3 } from "./ImageCard.jsx";
import { EventsPageImage4 } from "./ImageCard.jsx";
import { NewsPageImageCard } from "./ImageCard.jsx";
import { NewsPageImageCard1 } from "./ImageCard.jsx";
import { NewsPageImageCard2 } from "./ImageCard.jsx";
import { NewsPageImageCard3 } from "./ImageCard.jsx";


export function EventsPage(){
    return(
        <>
        <div className="">
           <NavBar/>
           <h2>Discover Events</h2>
           <p>Find and join sports Events happening Near you</p>
           <button className="createEventB">+  Create Event</button>
           <div className="EventDivSearch">
            <input className="inputEvent"type="text" placeholder="🔍 Search events..." />

            <label className="row" style={{gap:"8px",alignItems:"center"}}>
            <select className="select EventSortPos">
                <option>Basketball</option>
                <option>Football</option>
                <option>Tennis</option>
                <option>Running</option>
            </select>
            </label>
            
            <label className="row" style={{gap:"8px",alignItems:"center"}}>
            <select className="select EventSortPos">
                <option>All Levels</option>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
            </select>
            </label>
           </div>
                <EventsNavbar/>
                <EventsPageTabs/>

        </div>
        </>
    )
}

export function EventsPageTabs(){
    const EventItems=[
        {title: "Morning Basketball Pickup",date: "🗓️ Friday, Oct 31", time:"⏱ 8:00 AM - 10:00 AM",location:"Central Park Courts, Manhattan",participants: "8/10 participants", descript: "Casual pickup game for intermediate players. Bring your own water and towel.", link: "/events/MorningBasketballPickup1v1s"},
        {title: "Weekend Soccer Match",date: "🗓️ Saturday, Nov 1", time:"⏱ 2:00 PM - 6:00 PM",location:"Riverside Field, Queens",participants: "18/22 participants", descript: "Casual pickup game for intermediate players. Bring your own water and towel.", link: "/events/WeekendSoccerMatch"},
        {title: "Tennis Duos Match",date: "🗓️ Sunday, Dec 17", time:"⏱ 10:00 AM - 4:00 PM",location:"Metro Tennis Club, Brooklyn",participants: "12/16 participants", descript: "Casual pickup game for intermediate players. Bring your own water and towel.", link: "/events/TennisDuosMatch"},
        {title: "Marathon Training Group",date: "🗓️ Daily", time:"⏱ 6:00 AM - 8:00 AM",location:"Central Park Loop",participants: "24/30 participants", descript: "Casual pickup game for intermediate players. Bring your own water and towel.", link: "/events/MarathonTrainingGroup"},
    ]
    const images=[
        { image: "/MorningBasketballPickup1v1s.webp", title: "Basketball.jpg", link: "/events/MorningBasketballPickup1v1s" },
        { image: "/WeekendSoccerMatch.webp", title: "TennisDuosMatch.jpg", link: "/events/WeekendSoccerMatch" },
        { image: "/TennisDuosMatch.jpg", title: "TennisDuosMatch.jpg", link: "/events/TennisDuosMatch" },
        { image: "/MarathonTrainingGroup.webp", title: "MarathonTrainingGroup.jpg", link: "/events/MarathonTrainingGroup" },
    ]
    return(
        <>
        <div className="EventsPageBox">
        <div className="EventsPageTab">
            <div></div><div></div><div></div>
            <h4 className="" style={{position: "absolute",top: "40px" ,left: "200px"}}>Morning Basketball Pickup 1v1s</h4>
            <p className="" style={{position: "absolute",top: "65px",left: "200px"}}>Today, Dec 15</p>
            <p className="" style={{position: "absolute",top: "90px",left: "200px"}}>Central Park Courts, Manhattan</p>
            <p className="" style={{position: "absolute",top: "60px",left: "550px"}}>8:00 AM - 10:00 AM</p>
            <p className="" style={{position: "absolute",top: "90px",left: "550px"}}>8/10 participants</p>
            <p className="" style={{position: "absolute",top: "115px",left: "200px"}}>Casual pickup game for intermediate players. Bring your own water and towel.</p>
            <img src="" alt="" />
            <p></p>
            <p></p>
            <div></div>
            <div></div>
            <button className="EventsPageB" style={{position: "absolute",top: "30px",left: "1230px"}}>Join Event</button>
            <button className="EventsPageB" style={{position: "absolute",top: "70px",left: "1230px"}}>Save</button>
            <button className="EventsPageB" style={{position: "absolute",top: "110px",left: "1230px"}}>Share</button>
           <EventsPageImage1 key={images[0].link}{...images[0]}/>

        </div>
        <div className="EventsPageTab">
            <div></div><div></div><div></div>
            <h4 className="" style={{position: "absolute",top: "40px" ,left: "200px"}}>Weekend Soccer Tournament</h4>
            <p className="" style={{position: "absolute",top: "65px",left: "200px"}}>Saturday, Dec 16</p>
            <p className="" style={{position: "absolute",top: "90px",left: "200px"}}>Riverside Field, Queens</p>
            <p className="" style={{position: "absolute",top: "60px",left: "550px"}}>2:00 PM - 6:00 PM</p>
            <p className="" style={{position: "absolute",top: "90px",left: "550px"}}>18/22 participants</p>
            <p className="" style={{position: "absolute",top: "115px",left: "200px"}}>Annual community soccer tournament with multiple divisions and prizes.</p>
            <img src="" alt="" />
            <p></p>
            <p></p>
            <div></div>
            <div></div>
            <button className="EventsPageB" style={{position: "absolute",top: "30px",left: "1230px"}}>Join Event</button>
            <button className="EventsPageB" style={{position: "absolute",top: "70px",left: "1230px"}}>Save</button>
            <button className="EventsPageB" style={{position: "absolute",top: "110px",left: "1230px"}}>Share</button>
            <EventsPageImage2 key={images[1].link}{...images[1]}/>
        </div>
        <div className="EventsPageTab">
            <div></div><div></div><div></div>
            <h4 className="" style={{position: "absolute",top: "40px" ,left: "200px"}}>Morning Basketball Pickup 1v1s</h4>
            <p className="" style={{position: "absolute",top: "65px",left: "200px"}}>Today, Dec 15</p>
            <p className="" style={{position: "absolute",top: "90px",left: "200px"}}>Central Park Courts, Manhattan</p>
            <p className="" style={{position: "absolute",top: "60px",left: "550px"}}>8:00 AM - 10:00 AM</p>
            <p className="" style={{position: "absolute",top: "90px",left: "550px"}}>8/10 participants</p>
            <p className="" style={{position: "absolute",top: "115px",left: "200px"}}>Casual pickup game for intermediate players. Bring your own water and towel.</p>
            <img src="" alt="" />
            <p></p>
            <p></p>
            <div></div>
            <div></div>
            <button className="EventsPageB" style={{position: "absolute",top: "30px",left: "1230px"}}>Join Event</button>
            <button className="EventsPageB" style={{position: "absolute",top: "70px",left: "1230px"}}>Save</button>
            <button className="EventsPageB" style={{position: "absolute",top: "110px",left: "1230px"}}>Share</button>
            <EventsPageImage3 key={images[2].link}{...images[2]}/>
        </div>
        <div className="EventsPageTab">
            <div></div><div></div><div></div>
            <h4 className="" style={{position: "absolute",top: "40px" ,left: "200px"}}>Morning Basketball Pickup 1v1s</h4>
            <p className="" style={{position: "absolute",top: "65px",left: "200px"}}>Today, Dec 15</p>
            <p className="" style={{position: "absolute",top: "90px",left: "200px"}}>Central Park Courts, Manhattan</p>
            <p className="" style={{position: "absolute",top: "60px",left: "550px"}}>8:00 AM - 10:00 AM</p>
            <p className="" style={{position: "absolute",top: "90px",left: "550px"}}>8/10 participants</p>
            <p className="" style={{position: "absolute",top: "115px",left: "200px"}}>Casual pickup game for intermediate players. Bring your own water and towel.</p>
            <img src="" alt="" />
            <p></p>
            <p></p>
            <div></div>
            <div></div>
            <button className="EventsPageB" style={{position: "absolute",top: "30px",left: "1230px"}}>Join Event</button>
            <button className="EventsPageB" style={{position: "absolute",top: "70px",left: "1230px"}}>Save</button>
            <button className="EventsPageB" style={{position: "absolute",top: "110px",left: "1230px"}}>Share</button>
            <EventsPageImage4 key={images[3].link}{...images[3]}/>
        </div>

        </div>
        </>
    )
}

export function EventsNavbar(){
    const location = useLocation();

    return(
        <nav className="navpill">
            <div className="navpill-brand"></div>
                <ul className="navpill-links">
                    <li className={location.pathname === '/' ? 'active' : ''}>
                    <Link to="/sports">List View</Link>
                    </li>
                    <li className={location.pathname === '/' ? 'active' : ''}>
                    <Link to="/events">Calender View</Link>
                    </li>
                    <li className={location.pathname === '/' ? 'active' : ''}>
                    <Link to="/map">MapView</Link>
                    </li>
                   
                </ul>
        </nav>
    )
}

export function SportsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');
  
  const sports = [
    { name: "Basketball", type: "team", trending: true },
    { name: "Soccer", type: "team", trending: true },
    { name: "Tennis", type: "individual", trending: false },
    { name: "Running", type: "individual", trending: true },
    { name: "Swimming", type: "individual", trending: false },
    { name: "Cycling", type: "individual", trending: true }
  ];

  const filteredSports = sports.filter(sport => {
    if (activeTab === 'all') return true;
    if (activeTab === 'team') return sport.type === 'team';
    if (activeTab === 'individual') return sport.type === 'individual';
    if (activeTab === 'trending') return sport.trending;
    return true;
  });

  return (
    <div className="page-container">
      <h1>Choose Your Sport</h1>
      
      <div className="search-bar">
        <input 
          type="text" 
          placeholder="Search sports..."
          className="search-input"
        />
      </div>

      <div className="sports-tabs">
        {['All Sports', 'Team Sports', 'Individual', 'Trending'].map(tab => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab.toLowerCase().replace(' ', '-') ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.toLowerCase().replace(' ', '-'))}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="sports-grid">
        {filteredSports.map(sport => (
          <div 
            key={sport.name}
            className="sport-card"
            onClick={() => navigate(`/sport/${sport.name.toLowerCase()}`)}
          >
            <div className="sport-icon">
              {sport.name === 'Basketball' && '🏀'}
              {sport.name === 'Soccer' && '⚽'}
              {sport.name === 'Tennis' && '🎾'}
              {sport.name === 'Running' && '🏃'}
              {sport.name === 'Swimming' && '🏊'}
              {sport.name === 'Cycling' && '🚴'}
            </div>
            <h3>{sport.name}</h3>
            {sport.trending && <span className="trending-badge">Trending</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
;

export function NewsPage(){
  const images = [
  { image: "/NYCbasketball.jpg", title: "Basketball", NewsTitle: "Local Basketball League Championship Finals This Weekend",
      description: "The highly anticipated finals between Metro Hawks and City Thunder promises to be an exciting match.", published:  "⏱ 2 hours ago", user: "Jotaro Kujo",
      link: "/news/NYC-basketball", DivTitle: "Local Basketball League Championship Finals This Weekend", details: "The city’s excitement is building as the Local Basketball League Championship Finals tip off this weekend at the Community Sports Arena.After weeks of intense matchups, the Downtown Eagles and the Riverfront Hawks will face off for the championship title. Both teams have shown impressive form this season, setting the stage for a fast-paced and competitive finale. The best-of-three series begins Saturday at 6:00 p.m., with Game 2 scheduled for Sunday afternoon. If needed, a deciding Game 3 will be held on Monday evening. Fans can expect packed stands, halftime entertainment, and special community giveaways throughout the weekend. Tickets are available online and at the arena box office."
  },
  { image: "/NewRunningTrack.jpg", title: "Basketball",NewsTitle: "New Running Track Opens at Riverside Park", link: "/news/New-Running-Track-Opens-at-Riverside-Park" },
  { image: "/TennisTips.jpg", title: "Tennis",NewsTitle: "Tennis Pro Tips: Improving Your Backhand", link: "/news/Tennis-Pro-Tips:-Improving-Your-Backhand" },
  { image: "/FCLeague.jpg", title: "Football",NewsTitle: "Community FC League Registration Open", link: "/news/Community-FC-League-Registration-Open" }
  ]
 
  return(
    <div style={{height: "2000px"}}>
      <NavBar/>
      <h2 style={{position:"absolute", top: "50px", left: "27px"}}>News Page</h2>
      <NewsPageImageCard key={images[0].link}{...images[0]}/>
      <NewsPageImageCard1 key={images[1].link}{...images[1]}/>
      <NewsPageImageCard2 key= {images[2].link}{...images[2]}/>
      <NewsPageImageCard3 key={images[3]}{...images[3]} />
      <HomeSupportN/>
    </div>
  )
}


export function HomeSupportN(){
    const items =[
        {},
        {},
        {}
    ]
    return(
        <div className="HomeSupportN">
            <div className="SMenuSportsy">
                <h4 className="SMenuLogotxtAlign">Sportsy</h4>
                <p className="small">The social platform where athletes connect, 
                    compete, and grow together. 
                    Join thousands of sports enthusiasts 
                    in your area.</p>
                <button></button>
                <button></button>
                <button></button>
                <button></button>
            </div>
                <h5 className="SportsFAQ">Sports</h5>
            <div className="SMenuSports">
                <p className="xsmalltxt semi-bold">Football</p>
                <p className="xsmalltxt semi-bold">Basketball</p>
                <p className="xsmalltxt semi-bold">Tennis</p>
                <p className="xsmalltxt semi-bold">Running</p>
                <p className="xsmalltxt semi-bold">Swimming</p>
                <p className="xsmalltxt semi-bold">Cycling</p>
                <p className="xsmalltxt semi-bold">All Sports</p>
            </div>
                <h5 className="CommunityFAQ">Community</h5>
            <div className="SMenuCommunity">
                    <p className="xsmalltxt semi-bold">Football</p>
                    <p className="xsmalltxt semi-bold">Basketball</p>
                    <p className="xsmalltxt semi-bold">Tennis</p>
                    <p className="xsmalltxt semi-bold">Running</p>
                    <p className="xsmalltxt semi-bold">Swimming</p>
                    <p className="xsmalltxt semi-bold">Cycling</p>
                    <p className="xsmalltxt semi-bold">All Sports</p>
            </div>
                <h5 className="CompanyFAQ">Company</h5>
            <div className="SMenuCompany">
                <p className="xsmalltxt semi-bold">Football</p>
                <p className="xsmalltxt semi-bold">Basketball</p>
                <p className="xsmalltxt semi-bold">Tennis</p>
                <p className="xsmalltxt semi-bold">Running</p>
                <p className="xsmalltxt semi-bold">Swimming</p>
                <p className="xsmalltxt semi-bold">Cycling</p>
                <p className="xsmalltxt semi-bold">All Sports</p>
            </div>
                <h5 className="LegalFAQ">Legal</h5>
            <div className="SMenuLegal">
                <p className="xsmalltxt semi-bold">Football</p>
                <p className="xsmalltxt semi-bold">Basketball</p>
                <p className="xsmalltxt semi-bold">Tennis</p>
                <p className="xsmalltxt semi-bold">Running</p>
                <p className="xsmalltxt semi-bold">Swimming</p>
                <p className="xsmalltxt semi-bold">Cycling</p>
                <p className="xsmalltxt semi-bold">All Sports</p>
            </div>
                <h5 className="DevelopedWithFAQ">Developed With</h5>
            <div className="SMenuDevelopedWith">
                <p className="xsmalltxt semi-bold">JavaScript</p>
                <p className="xsmalltxt semi-bold">React</p>
                <p className="xsmalltxt semi-bold">Vite Framework</p>
                <p className="xsmalltxt semi-bold">HTML</p>
                <p className="xsmalltxt semi-bold">React Bits</p>
            </div>
            <hr className="line"/>
            <div className="copyrightDIV">
                <p className="xsmalltxt copyrightdivtxt ">© 2024 Sportsy. All rights reserved.</p>
            </div>
        </div>
    )
}