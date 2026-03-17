import React from "react";
import { IoSendOutline } from "react-icons/io5";
import './footer.css'
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import img1 from '../../assets/img1.png'
import img2 from '../../assets/img2.png'
import img3 from '../../assets/img3.png'





 function Footer(){
     let res = useNavigate()
    return(
        <>
         <div className="Footer">
            {/*  */}
            <div>
                <h1 className="font">Exclusive</h1>
                <h4 className="font1">Subscribe</h4>
                <p className="font2">Get 10% off your first order</p>
                <button className="button3" onClick={()=>res("/sign up")}>
                    <div>
                        <p className="font3">Enter your email</p>
                    </div>
                    <div>
                     <IoSendOutline  fontSize={30}  color="#FAFAFA"/>
                    </div>
                </button>
            </div>
            {/*  */}
            <div>
                <h4 className="font1">Support</h4>
                <p className="font2">111 Bijoy sarani, Dhaka,  DH 1515, Bangladesh.</p>
                <p className="font2">exclusive@gmail.com</p>
                <p className="font2">+88015-88888-9999</p>
            </div>
            {/*  */}
            <div>
                <h4 className="font1">Account</h4>
                <p className="font2">My Account</p>
                <p className="font2">My Account</p>
                <p className="font2">Cart</p>
                <p className="font2">Wishlist</p>
                <p className="font2">Shop</p>
            </div>
            {/*  */}
            <div>
                <h4 className="font1">Quick Link</h4>
                <p className="font2">Privacy Policy</p>
                <p className="font2">Terms Of Use</p>
                <p className="font2">FAQ</p>
                <p className="font2">Contact</p>
            </div>
            {/*  */}
            <div>
                <h4 className="font1">Download App</h4>
                <p className="font2">Save $3 with App New User Only</p>
                <div className="skaner">
                   <div><img src={img1}/></div>
                   <div>
                    <div><img src={img2}/></div>
                    <div><img src={img3}/></div>
                   </div>
                </div>
                <div className="ikons">
                    <div><FaFacebookF  color="#FFFFFF" fontSize={30}/></div>
                    <div><FaTwitter  color="#FFFFFF" fontSize={30}/></div>
                    <div><FaInstagram  color="#FFFFFF" fontSize={30}/></div>
                    <div>in</div>
                </div>
            </div>
         </div>
        </>
    )
}
export default Footer