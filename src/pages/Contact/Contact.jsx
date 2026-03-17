import { Link, useNavigate } from "react-router-dom"
import React, { useState } from "react"
import { BsFillTelephoneFill } from "react-icons/bs";
import './contact.css'
import { SlEnvolopeLetter } from "react-icons/sl";
import Footer from "../../components/footer/Footer";


export default function Contact(){
 let navigate = useNavigate()
 let [name, setname] = useState("")
 let [email, setemial] = useState("")
 let [phone, setphone] = useState("")
 let [massage, setmassage] = useState("")
 function ClerState(){
    setname("")
    setemial("")
    setphone("")
    setmassage("")
 }
 function Handlesubmit(e){
    e.preventDefault()
    ClerState()

    fetch("http://localhost:3002/aboutpeople",{
        method:"POST",
        headers:{
            "Content-type":"application-json"
        },
        body:JSON.stringify({
            name,setname,
            email,setemial,
            phone,setphone,
            massage,setmassage
        })
    })
 }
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
                 <Link to="/contact">
                              Contact
                            </Link>
            </h3>
            </div>
        </div>


        {/* contact part1 */}


       <div className="importcontact">
  
             <section className="piece">
<div className="piece1">
    <div className="wrapmain">
        <div><BsFillTelephoneFill fontSize={30}  color="#DB4444"/></div>
        <div><h4 className="html1">Call To Us</h4></div>
    </div>
    <p className="html2">We are available 24/7, 7 days a week.</p>
        <p className="html2">Phone: +8801611112222</p>
</div>
{/* piece1 */}
<div className="piece1">
    <div className="wrapmain">
        <div>  <SlEnvolopeLetter  fontSize={30}  color="#DB4444"/></div>
        <div><h4 className="html1">Write To US</h4></div>
    </div>
    <p className="html2">Fill out our form and we will contact you within 24 hours.</p>
    <p className="html2">Emails: customer@exclusive.com</p>
    <p className="html2">Emails: support@exclusive.com</p>
</div>

        </section>
        {/* part2 */}

        <section className="piece2">
            <div className="wrapinput">
                <form className="form1" onSubmit={Handlesubmit}>
                    <div className="wrapinput1">
                   <div><input type="text" placeholder=" your name" value={name} onChange={(e)=>setname(e.target.value)}/></div>
                   <div><input type="email" placeholder=" your email" value={email} onChange={(e)=>setemial(e.target.value)}/></div>
                   <div><input type="number" placeholder=" your phone"value={phone} onChange={(e)=>setphone(e.target.value)}/></div>
                    </div>
                    <input type="text" onChange={(e)=>setmassage(e.target.value)} value={massage} placeholder="your massage"/>
                    <button type="submit" className="redbtn">Send Massage</button>
                </form>
            </div>
        </section>

       </div>
       <Footer/>
        </>
    )
}