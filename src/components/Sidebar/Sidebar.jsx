import './Sidebar.css';
import { AiFillHome } from "react-icons/ai";
import { FaFilter, FaCloud,FaIdCardAlt } from "react-icons/fa";
import { MdLocationOn, MdGroups2 } from "react-icons/md";
import { LuSquarePercent } from "react-icons/lu";
import { BiSolidCalculator,  BiDownArrowAlt } from "react-icons/bi";
import { BiSolidReport } from "react-icons/bi";
import { RiCustomerServiceFill, RiHomeOfficeFill } from "react-icons/ri";
import { MdOutlineSettings, MdBroadcastOnHome } from "react-icons/md";
import { IoGitNetworkSharp } from "react-icons/io5";
import { GiAudioCassette } from "react-icons/gi";

function Sidebar() {
    return(
        <sidebar className="sidebar-container">
            <div>
                <h1 className="sidebar-heading">MENU</h1>
                <ul className="sidebar-menu-list">
                    <li className="list-inner-item blue-icon blue-colored-first-option"><AiFillHome className="list-icon blue-icon"/> Dashboard</li>
                    <li className="list-item blue-icon blue-colored-second-options"><p className="list-inner-item"><FaFilter className="list-icon blue-icon"/>Leads </p><BiDownArrowAlt /></li>
                    <li className="list-inner-item blue-icon blue-colored-second-options blue-colored-second"><FaFilter className="list-icon blue-icon"/>Leads</li>
                    <li className="list-item"><p className="list-inner-item"><MdLocationOn className="list-icon"/> Itinaries</p> <span>&gt;</span></li>
                    <li className="list-item"><p className="list-inner-item"><FaCloud className="list-icon"/>Google Reviews </p><span>&gt;</span></li>
                    <li className="list-item"><p className="list-inner-item"><LuSquarePercent className="list-icon"/> Vouchers </p><span>&gt;</span></li>
                    <li className="list-item"><p className="list-inner-item"><BiSolidCalculator className="list-icon"/> Accounts</p> <span>&gt;</span></li>
                    <li className="list-item"><p className="list-inner-item"><BiSolidReport className="list-icon"/>Reports</p> <span>&gt;</span></li>
                    <li className="list-item"><p className="list-inner-item"><RiCustomerServiceFill className="list-icon"/> Customer Support</p></li>
                </ul>

                <h1 className="sidebar-heading">USER CONTROL</h1>
                <ul className="sidebar-menu-list">
                    <li className="list-item"><p className="list-inner-item"><MdOutlineSettings className="list-icon"/> User Settings </p><span>&gt;</span></li>
                    <li className="list-item"><p className="list-inner-item"><IoGitNetworkSharp className="list-icon"/>Master Settings</p> <span>&gt;</span></li>
                    <li className="list-item"><p className="list-inner-item"><FaIdCardAlt className="list-icon"/> HRM</p> <span>&gt;</span></li>
                    <li className="list-item"><p className="list-inner-item"><GiAudioCassette className="list-icon"/>Assests Management</p><span>&gt;</span></li>
                </ul>
                <h1 className="sidebar-heading">PARTICIPANTS</h1>
                <ul className="sidebar-menu-list">
                    <li className="list-item"><p className="list-inner-item"><MdGroups2 className="list-icon"/> Itinerary Customers</p><span>&gt;</span></li>
                    <li className="list-item"><p className="list-inner-item"><RiHomeOfficeFill className="list-icon"/>Partners</p> <span>&gt;</span></li>
                    <li className="list-item"><p className="list-inner-item"><MdBroadcastOnHome className="list-icon"/>Suppliers</p> <span>&gt;</span></li>
                </ul>
                <h1 className="sidebar-heading">MISCELLANEOUS</h1>
            </div>
            
        </sidebar>
    )
}

export default Sidebar;