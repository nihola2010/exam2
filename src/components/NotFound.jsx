import React from "react";
import './NotFound.css'
import { Link, useNavigate } from "react-router-dom";
import Footer from "./footer/Footer";


export default function NotFound(){
    let nav = useNavigate()
    return(
        <>
        
         <div className="routes">
            <div><h3 className="tg1">
                 <Link to="/home">
                              home
                            </Link>
            </h3>
            </div>
            /
            <div> <h3 className="tg1">
                 <Link to="/notfound">
                              404 Error
                            </Link>
            </h3>
            </div>
        </div>

        <div className="not">
            <div>
                <h1 className="nottag">404 Not Found</h1>
                <p className="nattag1">Your visited page not found. You may go home page.</p>
                <button onClick={()=>nav("/home")} className="redbtn">Back to home page</button>
            </div>
        </div>
        <Footer/>
        </>
    )
}