import MainPage from './Pages/HomePage.jsx'
import React from 'react';

export default function LogInScreen(){
  function handleClick(){
    return(
      <MainPage/>
    )
  }
  return(
    <>
    <div className= "center LogInPgBg">
      <div className= "form">
        <header className="logoWrap">
          <img src={new URL('./assets/SportsyLogo.png', import.meta.url).href}
          alt="Sportsy Logo" 
          className= "logo"
          />
        </header>
        <label className="">Enter Username</label>

        <input className= "" type= "text" placeholder ="USERNAME"></input>

        <label>Enter Password</label>

        <input className="" type= "text" placeholder = "PASSWORD"></input>

        <button className= "logBut aqua" onClick={handleClick}>LOG IN</button>

        <label htmlFor=""> don't have an account?</label>
        <div><button className= "aqua " onClick={handleClick}>Sign Up</button></div>

      </div>
    </div>
    </>
  )
}

export function Header(){
  return(
    <header>
      <img src={new URL('../assets/SportsyLogo.png', import.meta.url).href}
      alt="Sportsy Logo" 
      className= "logo"
      />
    </header>
  )
}

