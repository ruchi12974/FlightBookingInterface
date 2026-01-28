import './Header.css';
import { FaFilter } from "react-icons/fa";
import { RxHamburgerMenu } from "react-icons/rx";
import { MdLocationOn } from "react-icons/md";
import { IoMdNotificationsOutline } from "react-icons/io";

function Header() {
    return (
        <header className="header-main-container">
         <div className='header-logo-menu-container'>
            <h1 className="gogaga-logo">go<span className="logo-letter-green">g</span>a<span className="logo-letter-green">g</span>a</h1>
            <RxHamburgerMenu />
        </div>   
        <div className="header-icon-boxes-container">
            <div className="three-box-main-container">
                <div className="first-box"></div>
                <div className="sec-third-box-container">
                    <div className="box">
                    </div>
                    <div className="box"></div>
                </div>
            </div>
            
                <div className="icon-box green-box"><FaFilter className="green-icon" /><div className="total-filter-count count-container">528</div></div>
                <div className="icon-box blue-box"><MdLocationOn className="blue-icon" /><div className="total-location-count count-container">1</div></div>
                <div className="icon-box orange-box"><IoMdNotificationsOutline className="orange-icon" /><div className="total-notification-count count-container">15</div></div>
            <div className="profile">
                <img className="profile-pic" src="" alt="p"/> 
                <span className="profile-name">Girish Kumar </span>
            </div>
        </div>

        </header>
    )
}

export default Header;