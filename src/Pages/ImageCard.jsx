import { useNavigate } from "react-router-dom";

//Da HomePage Sports Divvy
export default function BasketballImageCard({image, title, link}){
    const navigate = useNavigate();
    return(
        <div className="ImgCarte"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "550px",left: "65px"}}
        >
        <img src={image} alt={title} className="BasketballImg" />
        <div className="ImgOverlay" style={{  position: "absolute"}}>
            <h3>{title}</h3>
        </div>
        </div>
    )
}

export function FootballImageCard({image, title, link}){
    const navigate = useNavigate();
    return(
        <div className="ImgCarte"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "550px",left: "300px"}}
        >
        <img src={image} alt={title} className="Img"/>
        <div className="ImgOverlay" style={{position: "absolute"}}>
            <h3>{title}</h3>
        </div>
        </div>
    )
}


export function TennisImageCard({image, title, link}){
    const navigate = useNavigate();
    return(
        <div className="ImgCarte"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "550px",left: "535px"}}
        >
        <img src={image} alt={title} className="Img"/>
        <div className="ImgOverlay" style={{position: "absolute"}}>
            <h3>{title}</h3>
        </div>
        </div>
    )
}

export function RunningImageCard({image, title, link}){
    const navigate = useNavigate();
    return(
        <div className="ImgCarte"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "670px",left: "65px"}}
        >
        <img src={image} alt={title} className="Img"/>
        <div className="ImgOverlay" style={{position: "absolute"}}>
            <h3>{title}</h3>
        </div>
        </div>
    )
}

export function SwimmingImageCard({image, title, link}){
    const navigate = useNavigate();
    return(
        <div className="ImgCarte"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "670px",left: "300px"}}
        >
        <img src={image} alt={title} className="Img"/>
        <div className="ImgOverlay" style={{position: "absolute"}}>
            <h3>{title}</h3>
        </div>
        </div>
    )
}

export function RugbyImageCard({image, title, link}){
    const navigate = useNavigate();
    return(
        <div className="ImgCarte"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "670px",left: "535px"}}
        >
        <img src={image} alt={title} className="Img"/>
        <div className="ImgOverlay" style={{position: "absolute"}}>
            <h3>{title}</h3>
        </div>
        </div>
    )
}

export function NYCBasketImageCard({image, title, link}){
    const navigate = useNavigate();
    return(
        <div className="ChannelCard"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "20px",left: "300px"}}
        >
        <img src={image} alt={title} className="Channel"/>
        <div className="ChannelCardOverlay" style={{position: "absolute"}}>
        </div>
        </div>
    )
}

export function MarathonTrainingImageCard({image, title, link}){
    const navigate = useNavigate();
    return(
        <div className="ChannelCard"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "20px",left: "300px"}}
        >
        <img src={image} alt={title} className="Channel"/>
        <div className="ChannelCardOverlay" style={{position: "absolute"}}>
        </div>
        </div>
    )
}

export function TennisClubEliteImageCard({image, title, link}){
    const navigate = useNavigate();
    return(
        <div className="ChannelCard"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "20px",left: "300px"}}
        >
        <img src={image} alt={title} className="Channel"/>
        <div className="ChannelCardOverlay" style={{position: "absolute"}}>
        </div>
        </div>
    )
}
//Home Page News Div

export function NewsImageCard({image, title,NewsTitle,description, published, link}){
    const navigate = useNavigate();
    return(
        <div className="NewsCard"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "relative", top: "25px",left: "30px"}}
        >
        <img src={image} alt={title} className="Channel"/>
        <div className="NewsCardOverlay" style={{position: "absolute"}}>
            <h3 className="NewsSport">{title}</h3>
            <h3 className="NewsTitle">{NewsTitle}</h3>
            <p className="NewsDescription">{description}</p>
            <p className="NewsPublished">{published}</p>
        </div>
        </div>
    )
}
export function NewsImageCard1({image, title, link}){
    const navigate = useNavigate();
    return(
        <div className="NewsCard123"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "5px",left: "5px"}}
        >
        <img src={image} alt={title} className="News123"/>
        <div className="NewsCard123Overlay" style={{position: "absolute"}}>
        </div>
        </div>
    )
}
export function NewsImageCard2({image, title, link}){
    const navigate = useNavigate();
    return(
        <div className="NewsCard123"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "5px",left: "5px"}}
        >
        <img src={image} alt={title} className="News123"/>
        <div className="NewsCard123Overlay" style={{position: "absolute"}}>
        </div>
        </div>
    )
}
export function NewsImageCard3({image, title, link}){
    const navigate = useNavigate();
     return(
        <div className="NewsCard123"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "5px",left: "5px"}}
        >
        <img src={image} alt={title} className="News123"/>
        <div className="NewsCard123Overlay" style={{position: "absolute"}}>
        </div>
        </div>
    )
}

export function PfpCard({image, title, link}){
    const navigate = useNavigate();
     return(
        <div className="NewsCard123"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "5px",left: "5px"}}
        >
        <img src={image} alt={title} className="News123"/>
        <div className="NewsCard123Overlay" style={{position: "absolute"}}>
        </div>
        </div>
    )
}
//Da Events Page

export function EventsPageImage1({image, title, link}){
    const navigate = useNavigate();
     return(
        <div className="EventsPageImage"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "5px",left: "5px"}}
        >
        <img src={image} alt={title} className="EventsPage1234"/>
        <div className="EventsPageImageOverlay" style={{position: "absolute"}}>
        </div>
        </div>
    )
}
export function EventsPageImage2({image, title, link}){
    const navigate = useNavigate();
     return(
        <div className="EventsPageImage"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "5px",left: "5px"}}
        >
        <img src={image} alt={title} className="EventsPage1234"/>
        <div className="EventsPageImageOverlay" style={{position: "absolute"}}>
        </div>
        </div>
    )
}
export function EventsPageImage3({image, title, link}){
    const navigate = useNavigate();
     return(
        <div className="EventsPageImage"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "5px",left: "5px"}}
        >
        <img src={image} alt={title} className="EventsPage1234"/>
        <div className="EventsPageImageOverlay" style={{position: "absolute"}}>
        </div>
        </div>
    )
}
export function EventsPageImage4({image, title, link}){
    const navigate = useNavigate();
     return(
        <div className="EventsPageImage"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "5px",left: "5px"}}
        >
        <img src={image} alt={title} className="EventsPage1234"/>
        <div className="EventsPageImage1Overlay" style={{position: "absolute"}}>
        </div>
        </div>      
    )
}
//News Page

export function NewsPageImageCard({image, title,NewsTitle,description, published, link, DivTitle,details, user}){
    const navigate = useNavigate();
    return(
        <div className="NewsCardImage"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "relative", top: "65px",left: "30px"}}
        >
        <img src={image} alt={title} className="ZaNews"/>
        <div className="NewsCardImageOverlay" style={{position: "absolute"}}>
            <h3 className="NewsSport" style= {{position: "absolute", top: "470px", left:"20px"}}>{title}</h3>
            <h3 className="NewsTitle" style= {{position: "absolute", top: "490px", left:"20px"}}>{NewsTitle}</h3>
            <p className="NewsDescription" style= {{position: "absolute", top: "525px", left:"20px"}}>{description}</p>
            <p className="NewsPublished" style= {{position: "absolute", top: "550px", left:"20px"}}>{published}</p>
        <div className="ImgOverlay" style={{  position: "absolute"}}></div>
        </div>
        <div className="NewsPageDiv">
            <h1 className="" style={{position:"relative", left: "10px"}}>{DivTitle}</h1>
            <p className="NewsPageDetails" style={{position: "absolute", left: "10px"}}>{details}</p>
            <p style={{position: "absolute", top: "520px", left: "10px"}}>posted by: {user}</p>
            <label></label>
        </div>
        </div>
    )
}

export function NewsPageImageCard1({image, title,NewsTitle,description, published, link, DivTitle,details, user}){
    const navigate = useNavigate();
    return(
        <div className="NewsPageImage12"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "65px",left: "30px"}}
        >
        <img src={image} alt={title} className="ZaNews" style={{position: "absolute", top: "700px", left: "15px" }}/>
        <div className="" style={{position: "absolute"}}>
            <h3 className="NewsSport" style= {{position: "absolute", top: "700px", left:"225px", zIndex:"100", width: "400px"}}>{NewsTitle}</h3>
            <h3 className="NewsTitle" style= {{position: "absolute", top: "760px", left:"225px", zIndex:"100"}}>{NewsTitle}</h3>
            <p className="NewsDescription" style= {{position: "absolute", top: "825px", left:"20px", zIndex:"100"}}>{description}</p>
            <p className="NewsPublished" style= {{position: "absolute", top: "850px", left:"20px", zIndex:"100"}}>{published}</p>
        </div>
        <div className="NewsPageDiv1">
            <h1 className="" style={{position:"relative", left: "10px"}}>{DivTitle}</h1>
            <p className="NewsPageDetails" style={{position: "absolute", left: "10px"}}>{details}</p>
            <p style={{position: "absolute", top: "520px", left: "10px"}}>posted by: {user}</p>
            <label></label>
        </div>
        </div>
    )
}

export function NewsPageImageCard2({image, title,NewsTitle,description, published, link, DivTitle,details, user}){
    const navigate = useNavigate();
    return(
        <div className="NewsPageImage12"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{  position: "absolute", top: "65px",left: "80px"}}
        >
        <img src={image} alt={title} className="ZaNews" style={{position: "absolute", top: "700px", left: "660px" }}/>
        <div className="" style={{position: "absolute"}}>
            <h3 className="NewsSport" style= {{position: "absolute", top: "700px", left:"880px", zIndex:"100", width: "400px"}}>{NewsTitle}</h3>
            <h3 className="NewsTitle" style= {{position: "absolute", top: "760px", left:"880px", zIndex:"100"}}>{NewsTitle}</h3>
            <p className="NewsDescription" style= {{position: "absolute", top: "825px", left:"900px", zIndex:"100"}}>{description}</p>
            <p className="NewsPublished" style= {{position: "absolute", top: "850px", left:"20px", zIndex:"100"}}>{published}</p>
        </div>
        <div className="NewsPageDiv2">
            <h1 className="" style={{position:"absolute", left: "10px"}}>{DivTitle}</h1>
            <p className="NewsPageDetails" style={{position: "absolute", left: "10px"}}>{details}</p>
            <p style={{position: "absolute", top: "520px", left: "10px"}}>posted by: {user}</p>
            <label></label>
        </div>
        </div>
    )
}

export function NewsPageImageCard3({image, title,NewsTitle,description, published, link, DivTitle,details, user}){
    const navigate = useNavigate();
    return(
        <div className="NewsPageImage3"
        onClick={()=> navigate(link)}
        role = "button"
        onKeyDown={(e) => (e.key === "Enter" ? navigate(link) : null)}
        style={{position: "absolute", top: "65px",left: "120px"}}
        >
        <img src={image} alt={title} className="ZaNews" style={{position: "absolute", top: "1150px", left: "70px" }}/>
        <div className="" style={{position: "absolute"}}>
            <h3 className="NewsSport" style= {{position: "absolute", top: "1160px", left:"520px", zIndex:"100", width: "400px"}}>{NewsTitle}</h3>
            <h3 className="NewsTitle" style= {{position: "absolute", top: "1200px", left:"700px", zIndex:"100"}}>{NewsTitle}</h3>
            <p className="NewsDescription" style= {{position: "absolute", top: "1025px", left:"20px", zIndex:"100"}}>{description}</p>
            <p className="NewsPublished" style= {{position: "absolute", top: "1050px", left:"20px", zIndex:"100"}}>{published}</p>
        </div>
        <div className="NewsPageDiv3">
            <h1 className="" style={{position:"relative", left: "10px"}}>{DivTitle}</h1>
            <p className="NewsPageDetails" style={{position: "absolute", left: "10px"}}>{details}</p>
            <p style={{position: "absolute", top: "520px", left: "10px"}}>posted by: {user}</p>
            <label></label>
        </div>
        </div>
    )
}