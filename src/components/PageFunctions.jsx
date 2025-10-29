import { useNavigate } from "react-router-dom";
import { NYCBasketImageCard } from "../Pages/ImageCard";
import { MarathonTrainingImageCard } from "../Pages/ImageCard";
import { TennisClubEliteImageCard } from "../Pages/ImageCard";
import { NewsImageCard } from "../Pages/ImageCard";
import { NewsImageCard1 } from "../Pages/ImageCard";
import { NewsImageCard2 } from "../Pages/ImageCard";
import { NewsImageCard3 } from "../Pages/ImageCard";

import { EventsPage } from "../Pages/SubPages";

export function EventsDiv(){
    const navigate = useNavigate();
const Events =[
    {title: "Morning Basketball 1v1s",sport:"Basketball",day:"🗓️ Today",time: "⏱️ 8:00 AM",location:"📍 Central Park Courts",numdeperson:"👤 8/10", user_id: "",cost:"Free"},
    {title: "Weekend Soccer Match",sport:"Soccer",day:"🗓️ Sunday",time: "⏱️ 20:00 PM",location:"📍 Riverside Field",numdeperson:"👤 18/22", user_id: "",cost: "€5"},
    {title: "Tennis Duo's Tournament",sport:"Tennis",day:"🗓️ Saturday",time: "⏱️ 10:00 AM",location:"📍 Metro Tennis Club",numdeperson:"👤 12/16", user_id: "", cost:"€15"},
    {title: "Tennis Duo's Tournament",sport:"Tennis",day:"🗓️ Saturday",time: "⏱️ 10:00 AM",location:"📍 Metro Tennis Club",numdeperson:"👤 12/16", user_id: "", cost:"€15"},
]

return(
    <div className="EventsNearBox">
        <h4 className="EventsNearYou">Events Near you</h4>
        <button className="ViewMap" onClick={()=> navigate("/map")}>View Map</button>
        <div className="EventTab" style= {{top: "20px", left: "30px"}} onClick={()=>navigate("/MorningBasketball1v1s")}>
            <h5 className="EventTitle">{Events[0].title}</h5>
            <p className="xsmalltext" style={{top: "35px", left: "5px"}}>{Events[0].sport}</p>
            <p className="xsmalltext" style={{top: "55px", left: "15px"}}>{Events[0].day}</p>
            <p className="xsmalltext" style={{top: "55px", left: "350px"}}>{Events[0].time}</p>
            <p className="xsmalltext" style={{top: "75px", left: "15px"}}>{Events[0].location}</p>
            <p className="xsmalltext" style={{top: "75px", left: "350px"}}>{Events[0].numdeperson}</p>
            <p className="xsmalltext">{Events[0].user_id}</p>
            <p className="xsmalltext" style={{top: "10px", left: "650px"}}>{Events[0].cost}</p>
            
        </div>
        <div className="EventTab" style= {{top: "30px", left: "30px"}} onClick={()=>navigate("/WeekendSoccerMatch")}>
            <h5 className="EventTitle">{Events[1].title}</h5>
            <p className="xsmalltext" style={{top: "35px", left: "5px"}}>{Events[1].sport}</p>
            <p className="xsmalltext" style={{top: "55px", left: "15px"}}>{Events[1].day}</p>
            <p className="xsmalltext" style={{top: "55px", left: "350px"}}>{Events[1].time}</p>
            <p className="xsmalltext" style={{top: "75px", left: "15px"}}>{Events[1].location}</p>
            <p className="xsmalltext" style={{top: "75px", left: "350px"}}>{Events[1].numdeperson}</p>
            <p className="xsmalltext">{Events[1].user_id}</p>
            <p className="xsmalltext" style={{top: "10px", left: "650px"}}>{Events[1].cost}</p>
        </div>
        <div className="EventTab" style= {{top: "40px", left: "30px"}} onClick={()=>navigate("/TennisDuosMatch")}>
            <h5 className="EventTitle">{Events[2].title}</h5>
            <p className="xsmalltext" style={{top: "35px", left: "5px"}}>{Events[2].sport}</p>
            <p className="xsmalltext" style={{top: "55px", left: "15px"}}>{Events[2].day}</p>
            <p className="xsmalltext" style={{top: "55px", left: "350px"}}>{Events[2].time}</p>
            <p className="xsmalltext" style={{top: "75px", left: "15px"}}>{Events[2].location}</p>
            <p className="xsmalltext" style={{top: "75px", left: "350px"}}>{Events[2].numdeperson}</p>
            <p className="xsmalltext">{Events[2].user_id}</p>
            <p className="xsmalltext" style={{top: "10px", left: "650px"}}>{Events[2].cost}</p>
        </div>
        <button className="MoreEvents" onClick={()=> navigate("/events")}> More Events </button>
    </div>
    )
}
export function TrendingChannel(){
    const navigate = useNavigate();
const Channels =[
    {channel: "NYC Basketball",title:"Connect with basketball players across NYC",users:"👤 100",online: "🟢 67 online",},
    {channel: "Marathon Training",title:"Training tips and support for marathon runners",users:"👤 100",online: "🟢 22 online"},
    {channel: "Tennis Club Elite",title:"Advanced tennis players community",users:"👤 100",online: "🟢 39 online"},
    {channel: "Soccer Enthousiasts",title:"Local soccer matches and discussions",users:"👤 100",online: "🟢 98 online"}
]
const images = [
    { image: "/NYCbasketball.jpg", title: "Basketball.jpg", link: "/channels/NYC-basketball" },
    { image: "/Marathon.jpeg", title: "Football.jpg", link: "/channels/marathon-training" },
    { image: "/TennisClubElite.jpg", title: "Tennis.jpg", link: "/channels/TennisClubElite" },
]
return(
    <div className="TrendingChannelsBox">
        <h4 className="EventsNearYou">📈 Trending Channels</h4>
        <div className="TrendingTab" style= {{top: "20px", left: "20px"}} onClick={()=> navigate(images[0].link)}>
            <h5 className="ChannelTitle">{Channels[0].channel}</h5>
            <p className="xsmalltext" style={{top: "35px", left: "45px"}}>{Channels[0].title}</p>
            <p className="xsmalltext" style={{top: "60px", left: "45px"}}>{Channels[0].users}</p>
            <p className="xsmalltext" style={{top: "60px", left: "100px"}}>{Channels[0].online}</p>
            <p className="xsmalltext">{Channels[0].user_id}</p>
            <NYCBasketImageCard key={images[0].link} {...images[0]}/>

        </div>
        <div className="TrendingTab" style= {{top: "30px", left: "20px"}} onClick={()=> navigate(images[1].link)}>
            <h5 className="ChannelTitle">{Channels[1].channel}</h5>
            <p className="xsmalltext" style={{top: "35px", left: "45px"}}>{Channels[1].title}</p>
            <p className="xsmalltext" style={{top: "60px", left: "45px"}}>{Channels[1].users}</p>
            <p className="xsmalltext" style={{top: "60px", left: "100px"}}>{Channels[1].online}</p>
            <p className="xsmalltext">{Channels[1].user_id}</p>
            <MarathonTrainingImageCard key={images[1].link} {...images[1]}/>
        </div>
        <div className="TrendingTab" style= {{top: "40px", left: "20px"}} onClick={()=> navigate(images[2].link)}>
            <h5 className="ChannelTitle">{Channels[2].channel}</h5>
            <p className="xsmalltext" style={{top: "35px", left: "45px"}}>{Channels[2].title}</p>
            <p className="xsmalltext" style={{top: "60px", left: "45px"}}>{Channels[2].users}</p>
            <p className="xsmalltext" style={{top: "60px", left: "100px"}}>{Channels[2].online}</p>
            <p className="xsmalltext">{Channels[2].user_id}</p>
            <TennisClubEliteImageCard key={images[2].link} {...images[2]}/>
        </div>
        <button className="ExploreAllChannels" onClick={()=> navigate("/channels")}> Explore All Channels </button>
    </div>
    )
}

export function SportsNews(){
    const navigate = useNavigate();
const Channels =[
{sport: "NYC Basketball",title:"Local Basketball League Championship Finals This Weekend",description:"The highly anticipated finals between Metro Hawks and City Thunder promises to be an exciting match.",published:"⏱ 2 hours ago",},
]
const images = [
{ image: "/NYCbasketball.jpg", title: "Basketball", NewsTitle: "Local Basketball League Championship Finals This Weekend",
     description: "The highly anticipated finals between Metro Hawks and City Thunder promises to be an exciting match.", published:  "⏱ 2 hours ago",
     link: "/news/NYC-basketball" },
{ image: "/NewRunningTrack.jpg", title: "Basketball", link: "/news/New-Running-Track-Opens-at-Riverside-Park" },
{ image: "/TennisTips.jpg", title: "Basketball", link: "/news/Tennis-Pro-Tips:-Improving-Your-Backhand" },
{ image: "/FCLeague.jpg", title: "Basketball", link: "/news/Community-FC-League-Registration-Open" },
    ]
    return(
        <div className="SportsNewsBox">
            <h5 className="LatestSports">📰 Latest Sports News</h5>
            <button className="ViewAll" onClick={()=> navigate("/news")}>View All</button>
            <NewsImageCard key={images[0].link}{...images[0]}/>
            <div className="NewsTab" style= {{top: "40px", left: "30px"}} onClick={()=> navigate(images[1].link)}>
                <div style= {{ position: "relative", top: "-20px", left: "90px"}}><p className="xsmalltext">Running</p></div>
                <p className="xsmalltext" style= {{top: "0px", left: "160px"}}>⏱ 5 hours ago</p>
                <h5 style= {{position: "relative",top: "5px", left: "90px"}} >New Running Track Opens at Riverside Park</h5>
                <p className="xsmalltext" style= {{top: "40px", left: "90px"}}>The city unveiled a state-of-the-art 400m track with modern facilities for all runners.</p>
                <NewsImageCard1 key={images[1].link}{...images[1]}/>
            </div>
            <div className="NewsTab" style= {{top: "50px", left: "30px"}} onClick={()=> navigate(images[2].link)}>
                <div style= {{ position: "relative", top: "-20px", left: "90px"}}><p className="xsmalltext" >Tennis</p></div>
                <p className="xsmalltext" style= {{top: "0px", left: "160px"}}>⏱ 12 hours ago</p>
                <h5 style= {{position: "relative",top: "5px", left: "90px"}} >Tennis Pro Tips: Improving Your Backhand</h5>
                <p className="xsmalltext" style= {{top: "40px", left: "90px"}}>Professional coach Jennifer Kim shares essential techniques to master your backhand stroke.</p>
                <NewsImageCard2 key={images[2].link}{...images[2]}/>
            </div>
            <div className="NewsTab" style= {{top: "60px", left: "30px"}} onClick={()=> navigate(images[3].link)}>
                <div style= {{ position: "relative", top: "-20px", left: "90px"}}><p className="xsmalltext" >Football</p></div>
                <p className="xsmalltext" style= {{top: "0px", left: "160px"}}>⏱ 18 hours ago</p>
                <h5 style= {{position: "relative",top: "5px", left: "90px"}} >Community FC League Registration Open</h5>
                <p className="xsmalltext" style= {{top: "40px", left: "90px"}}>Join the fall season with teams for all skill levels. Early bird pricing ends this Friday.</p>
                <NewsImageCard3 key={images[3].link}{...images[3]}/>
            </div>
        </div>
    )
}

export function CoachesDiv(){
    const coaches = [
        {coach: "Henriqué Hernandez", sport:"Basketball Coach" ,years: "• 8 years", rating: "⭐4.4", students: "👥 54 students", cost: "€25/session" },
        {coach: "Dhruv D. Chulani", sport:"Football Coach" ,years: "• 4 years", rating: "⭐5.0", students: "👥 98 students", cost: "€25/session" },
        {coach: "Roronoa Zoro", sport:"Tennis Coach" ,years: "• 5 years", rating: "⭐4.6", students: "👥 34 students", cost: "€25/session" }
    ]
return(
    <div className="CoachesBox">
        <h4 className="SuggestedCoaches">🎖️ Suggested Coaches</h4>
        <div className="CoachTab" style= {{top: "0px", left: "20px"}} >
            <h5 className="ChannelTitle">{coaches[0].channel}</h5>
            <h5 className="CoachName">{coaches[0].coach}</h5>
            <p className="xsmalltext" style={{top: "30px", left: "60px"}}>{coaches[0].sport}</p>
            <p className="xsmalltext" style={{top: "30px", left: "150px"}}>{coaches[0].years}</p>
            <p className="xsmalltext" style={{top: "50px", left: "60px"}}>{coaches[0].rating}</p>
            <p className="xsmalltext" style={{top: "50px", left: "100px"}}>{coaches[0].students}</p>
            <p className="xsmalltext" style={{top: "15px", left: "370px"}}>{coaches[0].cost}</p>
            <p className="xsmalltext">{coaches[0].user_id}</p>
        </div>
        <div className="CoachTab" style= {{top: "10px", left: "20px"}} >
            <h5 className="ChannelTitle">{coaches[1].channel}</h5>
            <h5 className="CoachName">{coaches[1].coach}</h5>
            <p className="xsmalltext" style={{top: "30px", left: "60px"}}>{coaches[1].sport}</p>
            <p className="xsmalltext" style={{top: "30px", left: "140px"}}>{coaches[1].years}</p>
            <p className="xsmalltext" style={{top: "50px", left: "60px"}}>{coaches[1].rating}</p>
            <p className="xsmalltext" style={{top: "50px", left: "100px"}}>{coaches[1].students}</p>
            <p className="xsmalltext" style={{top: "15px", left: "370px"}}>{coaches[1].cost}</p>
            <p className="xsmalltext">{coaches[1].user_id}</p>
        </div>
        <div className="CoachTab" style= {{top: "20px", left: "20px"}} >
            <h5 className="ChannelTitle">{coaches[2].channel}</h5>
            <h5 className="CoachName">{coaches[2].coach}</h5>
            <p className="xsmalltext" style={{top: "30px", left: "60px"}}>{coaches[2].sport}</p>
            <p className="xsmalltext" style={{top: "30px", left: "140px"}}>{coaches[2].years}</p>
            <p className="xsmalltext" style={{top: "50px", left: "60px"}}>{coaches[2].rating}</p>
            <p className="xsmalltext" style={{top: "50px", left: "100px"}}>{coaches[2].students}</p>
            <p className="xsmalltext" style={{top: "15px", left: "370px"}}>{coaches[2].cost}</p>
            <p className="xsmalltext">{coaches[2].user_id}</p>
        </div>
        <button className="BrowseAllCoaches" onClick={()=> navigate("/coaches")}>Browse All Coaches</button>
    </div>
)
}

export function HomeSupport(){
    const items =[
        {},
        {},
        {}
    ]
    return(
        <div className="SupportMenu">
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