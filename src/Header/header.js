import { Link } from 'react-router-dom'
import './header.css'
import {useState} from 'react'
import { FaFacebookF } from "react-icons/fa6";
import { FaTwitter,FaInstagram } from "react-icons/fa";



const Header = () =>{
const [activeTab,setActiveTab] = useState("Home")

    return(
        <header className="header">
            <div className="header-logo">
                <Link to="/" onClick={()=>setActiveTab("Home")}><img src="/logo.png" alt="logo" /></Link>
            </div>
            <nav className="header-nav">
                <Link to="/" className={`nav-link ${activeTab==="Home"?"active":""}` }onClick={()=>setActiveTab("Home")} >Home</Link>
                <Link to="/cart" className={`nav-link ${activeTab==="Cart"?"active":""}`} onClick={()=>setActiveTab("Cart")}>Recipes</Link>
                <Link to="/login" className={`nav-link ${activeTab==="Login"?"active":""}`} onClick={()=>setActiveTab("Login")}>Blog</Link>
                <Link to="/contact" className={`nav-link ${activeTab==="Contact"?"active":""}`} onClick={()=>setActiveTab("Contact")}>Contact</Link>
                <Link to="/about" className= {`nav-link ${activeTab==="About"?"active":""}`} onClick={()=>setActiveTab("About")}>About Us</Link>
            </nav>
            <div className='social-icons'>
                <FaFacebookF  className='icon'/>
                <FaTwitter className='icon'/>
                <FaInstagram className='icon'/>
            </div>
        </header>
    )
}

export default Header
 