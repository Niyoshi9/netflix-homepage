import React from "react";
import "./NavBar.css";

export default function NavBar() {
    return (
         <>
         <div className="main">
<div className="nav">
<div className="logo">
<img src="https://pngimg.com/d/netflix_PNG6.png"  style={{ width: '200px', height: '100px' }}/>


<div className="language">
<select className="lang-opt">
<option> 水A English </option>

</select>

</div>
<div className="sign">Sign Out
</div>
</div>

<div className="box">
    
<div className="overlay">

<div className="f-line">Unlimited movies, TV
</div>

<div className="s-line">shows and more
</div>
<div className="th-line">Starts at ₹149. Cancel at any time.

</div>
<div className="membership">Restart Your Membership   <i className="fa-solid fa-angle-right"></i>
</div>
</div>
</div>
</div>
</div></>
    );
}