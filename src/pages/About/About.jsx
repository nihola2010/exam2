import React from "react"
import { Link, useNavigate } from "react-router-dom"
import './About.css'
import rasm2 from '../../assets/rasm2.png'
import CountUp from "react-countup";

import rasm1 from '../../assets/rasm1.png'
import rasm3 from '../../assets/rasm3.png'
import rasm4 from '../../assets/rasm4.png'
import rasm5 from '../../assets/rasm5.png'
import man from '../../assets/man.png'
import man1 from '../../assets/man1.png'
import twitter from '../../assets/icon.png'
import instagram from '../../assets/ikon2.png'
import initial from '../../assets/ikon1.png'
import woman from '../../assets/woman.png'
import full from '../../assets/full.png'
import service from '../../assets/service.png'
import service2 from '../../assets/service2.png'

import service1 from '../../assets/service1.png'
import Footer from "../../components/footer/Footer";
export default function About(){
    let res = useNavigate()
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
                 <Link to="/about">
                              about
                            </Link>
            </h3>
            </div>
        </div>
        {/* section1 start */}


        <div className="part1">
              <div className="txt1">
                  <h1 className="tg2">Our Story</h1>
                  <p  className="tg3">Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region. </p>
                  <p  className="tg4">Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging  from consumer.</p>
              </div>
            <div>
                <img src={rasm1} className="max-img"/>
            </div>
        </div>
        {/* third part */}


        <section className="part2">
            <div className="part2scard">
                <img src={rasm2} className="min-img"/>
                 <h3>
        <CountUp start={0} end={105} duration={2} className="countup" />
      </h3>
      <p className="tg5">Sallers active our site</p>
            </div>
             <div className="part2scard">
                <img src={rasm3} className="min-img"/>
                 <h3>
        <CountUp start={0} end={33} duration={2} className="countup" />
      </h3>
      <p className="tg5">Mopnthly Produduct Sale</p>
            </div>
               <div className="part2scard">
                <img src={rasm4} className="min-img"/>
                 <h3>
        <CountUp start={0} end={45} duration={2} className="countup" />
      </h3>
      <p className="tg5">Customer active in our site</p>
            </div>
             <div className="part2scard">
                <img src={rasm5} className="min-img"/>
                 <h3>
        <CountUp start={0} end={25} duration={2} className="countup" />
      </h3>
      <p className="tg5">Anual gross sale in our site</p>
            </div>
        </section>


        {/* fourth section */}

        <section className="part4">
            <div className="portfolio">
                <img src={man} className="man" alt="Tom Cruise"  />
                <h3 className="tg6">Tom Cruise</h3>
                <p className="tag7">Founder & Chairman</p>
                <div className="wrap-ikons">
                    <div>
                        <img src={twitter}/>
                    </div>
                    <div>
                        <img src={instagram}/>
                    </div>
                    <div>
                        <img src={initial}/>
                    </div>
                </div>
            </div>
            {/* 2 */}

            <div className="portfolio">
                <img src={woman} className="man"/>
                <h3 className="tg6">Emma Watson</h3>
                <p className="tag7">Managing Director</p>
                <div className="wrap-ikons">
                    <div>
                        <img src={twitter}/>
                    </div>
                    <div>
                        <img src={instagram}/>
                    </div>
                    <div>
                        <img src={initial}/>
                    </div>
                </div>
            </div>
            {/* 3 */}

            <div className="portfolio">
                <img src={man1} className="man"/>
                <h3 className="tg6">Will Smith</h3>
                <p className="tag7">Product Designer</p>
                <div className="wrap-ikons">
                    <div>
                        <img src={twitter}/>
                    </div>
                    <div>
                        <img src={instagram}/>
                    </div>
                    <div>
                        <img src={initial}/>
                    </div>
                </div>
            </div>
            
        </section>
       <div className="full">
        <div> <img src={full}/></div>
       </div>
       {/* dnsdbs */}



        <div className="finals">
            <div>
                <img src={service}/>
                <h4 className="tg8">FREE AND FAST DELIVERY</h4>
                <p className="tg9">Free delivery for all orders over $140</p>
            </div>
             <div>
                <img src={service1}/>
                <h4 className="tg8">24/7 CUSTOMER SERVICE</h4>
                <p className="tg9">Friendly 24/7 customer support</p>
            </div>
             <div>
                <img src={service2}/>
                <h4 className="tg8">MONEY BACK GUARANTEE</h4>
                <p className="tg9">We reurn money within 30 days</p>
            </div>
        </div>
        <Footer/>
        </>
       
    )
}