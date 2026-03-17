import React, { useEffect, useState } from "react";
import "./Home.css";
import {
  FiChevronRight,
  FiArrowRight,
  FiHeart,
  FiEye,
  FiArrowLeft,
  FiArrowRight as FiArrowRightIcon,
  FiSmartphone,
  FiMonitor,
  FiWatch,
  FiCamera,
  FiHeadphones,
} from "react-icons/fi";
import { LuGamepad2 } from "react-icons/lu";
import phoneImage from "../../assets/iphone.png";
import "swiper/css/pagination";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import boomBox from "../../assets/boombox.png";
import { toast } from "react-toastify";

function Home() {
  const categories = [
    "Woman’s Fashion",
    "Men’s Fashion",
    "Electronics",
    "Home & Lifestyle",
    "Medicine",
    "Sports & Outdoor",
    "Baby’s & Toys",
    "Groceries & Pets",
    "Health & Beauty",
  ];

  const browseCategories = [
    { id: 1, name: "Phones", icon: <FiSmartphone /> },
    { id: 2, name: "Computers", icon: <FiMonitor /> },
    { id: 3, name: "SmartWatch", icon: <FiWatch /> },
    { id: 4, name: "Camera", icon: <FiCamera /> },
    { id: 5, name: "HeadPhones", icon: <FiHeadphones /> },
    { id: 6, name: "Gaming", icon: <LuGamepad2 /> },
  ];

  const [products, setProducts] = useState([]);
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 23,
    minutes: 19,
    seconds: 56,
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data || []);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;

          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;

            if (hours > 0) {
              hours--;
            } else {
              hours = 23;

              if (days > 0) {
                days--;
              } else {
                clearInterval(interval);
              }
            }
          }
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleAddToCart = (product) => {
    const existingCart = JSON.parse(localStorage.getItem("carts")) || [];

    const alreadyExists = existingCart.find((item) => item.id === product.id);

    if (alreadyExists) {
      toast.error("Already added. You can change quantity in cart");
      return;
    }

    const productToSave = {
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1,
    };

    const updatedCart = [...existingCart, productToSave];
    localStorage.setItem("carts", JSON.stringify(updatedCart));

    toast.success("Successfully added to cart");
  };

  const formatTime = (value) => String(value).padStart(2, "0");

  return (
    <>
      <section className="hero">
        <div className="hero-sidebar">
          {categories.map((item, index) => (
            <a href="/" key={index} className="hero-category">
              <span>{item}</span>
              {(index === 0 || index === 1) && <FiChevronRight />}
            </a>
          ))}
        </div>

        <div className="hero-banner">
          <Swiper
            spaceBetween={30}
            pagination={{ clickable: true }}
            modules={[Pagination]}
            className="mySwiper"
          >
            {[...Array(5)].map((_, i) => (
              <SwiperSlide key={i}>
                <div className="hero-slide">
                  <div className="hero-content">
                    <div className="hero-brand">
                      <span className="hero-apple"></span>
                      <span>iPhone 14 Series</span>
                    </div>

                    <h1>
                      Up to 10%
                      <br />
                      off Voucher
                    </h1>

                    <a href="/" className="hero-shop">
                      <span>Shop Now</span>
                      <FiArrowRight />
                    </a>
                  </div>

                  <div className="hero-image-wrap">
                    <img
                      src={phoneImage}
                      alt="iPhone 14"
                      className="hero-image"
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section className="home-section flash-sales">
        <div className="section-tag">
          <span className="section-tag-box"></span>
          <p>Today’s</p>
        </div>

        <div className="flash-header">
          <div className="flash-header-left">
            <h2>Flash Sales</h2>

            <div className="flash-timer">
              <div className="time-box">
                <span className="time-label">Days</span>
                <span className="time-value">{formatTime(timeLeft.days)}</span>
              </div>

              <span className="time-separator">:</span>

              <div className="time-box">
                <span className="time-label">Hours</span>
                <span className="time-value">{formatTime(timeLeft.hours)}</span>
              </div>

              <span className="time-separator">:</span>

              <div className="time-box">
                <span className="time-label">Minutes</span>
                <span className="time-value">
                  {formatTime(timeLeft.minutes)}
                </span>
              </div>

              <span className="time-separator">:</span>

              <div className="time-box">
                <span className="time-label">Seconds</span>
                <span className="time-value">
                  {formatTime(timeLeft.seconds)}
                </span>
              </div>
            </div>
          </div>

          <div className="flash-arrows">
            <button type="button" className="arrow-btn">
              <FiArrowLeft />
            </button>
            <button type="button" className="arrow-btn">
              <FiArrowRightIcon />
            </button>
          </div>
        </div>

        <div className="flash-products">
          {products.slice(0, 5).map((product) => (
            <div className="flash-card" key={product.id}>
              <div className="flash-image-box">
                <span className="flash-discount">
                  -{Math.round(Math.random() * 100)}%
                </span>

                <div className="flash-icons">
                  <button type="button" className="flash-icon-btn">
                    {/* dssssssssssssssssssssssssssss */}
                    <FiHeart />            
                    {/* djsssssssssssssssssssssssssss */}
                  </button>
                  <button type="button" className="flash-icon-btn">
                    <FiEye />
                  </button>
                </div>

                <img
                  src={product.image}
                  alt={product.title}
                  className="flash-product-image"
                />

                <button
                  type="button"
                  className="add-cart-btn"
                  onClick={() => handleAddToCart(product)}
                >
                  Add To Cart
                </button>
              </div>

              <div className="flash-card-body">
                <h3>{product.title}</h3>

                <div className="flash-prices">
                  <span className="new-price">${product.price}</span>
                  <span className="old-price">
                    ${Math.round(product.price + 15)}
                  </span>
                </div>
                <div className="flash-rating">
                  <div className="star filled">★★★★★</div>
                  {product.rating.rate}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="btn-container">
          <button className="all-products">View All products</button>
        </div>
      </section>
      <section className="home-section browse-category">
        <div className="section-tag">
          <span className="section-tag-box"></span>
          <p>Categories</p>
        </div>

        <div className="section-head browse-header">
          <h2>Browse By Category</h2>

          <div className="browse-arrows">
            <button type="button" className="arrow-btn">
              <FiArrowLeft />
            </button>
            <button type="button" className="arrow-btn">
              <FiArrowRightIcon />
            </button>
          </div>
        </div>

        <div className="browse-grid">
          {browseCategories.map((item) => (
            <div
              key={item.id}
              className={`browse-card ${item.active ? "active" : ""}`}
            >
              <div className="browse-icon">{item.icon}</div>
              <p>{item.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="home-section best-selling">
        <div className="section-tag">
          <span className="section-tag-box"></span>
          <p>This Month</p>
        </div>

        <div className="section-head best-header">
          <h2>Best Selling Products</h2>
          <button className="best-view-all">View All</button>
        </div>

        <div className="best-products">
          {products.slice(0, 4).map((product) => (
            <div className="flash-card best-card" key={product.id}>
              <div className="flash-image-box best-image-box">
                <div className="flash-icons">
                  <button type="button" className="flash-icon-btn">
                    <FiHeart />
                  </button>
                  <button type="button" className="flash-icon-btn">
                    <FiEye />
                  </button>
                </div>

                <img
                  src={product.image}
                  alt={product.title}
                  className="flash-product-image"
                />
              </div>

              <div className="flash-card-body">
                <h3>{product.title}</h3>

                <div className="flash-prices">
                  <span className="new-price">${product.price}</span>
                  <span className="old-price">
                    ${Math.round(product.price + 100)}
                  </span>
                </div>

                <div className="flash-rating">
                  <div className="star filled">★★★★★</div>
                  <span className="rating-count">(65)</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="music-banner">
        <div className="music-content">
          <p className="music-category">Categories</p>

          <h2 className="music-title">
            Enhance Your
            <br />
            Music Experience
          </h2>

          <div className="music-timer">
            <div className="music-time-box">
              <span className="music-time-value">23</span>
              <span className="music-time-label">Hours</span>
            </div>

            <div className="music-time-box">
              <span className="music-time-value">05</span>
              <span className="music-time-label">Days</span>
            </div>

            <div className="music-time-box">
              <span className="music-time-value">59</span>
              <span className="music-time-label">Minutes</span>
            </div>

            <div className="music-time-box">
              <span className="music-time-value">35</span>
              <span className="music-time-label">Seconds</span>
            </div>
          </div>

          <button className="music-buy-btn">Buy Now!</button>
        </div>

        <div className="music-image-wrap">
          <img src={boomBox} alt="JBL Speaker" className="music-image" />
        </div>
      </section>
      <section className="home-section explore-products">
        <div className="section-tag">
          <span className="section-tag-box"></span>
          <p>Our Products</p>
        </div>

        <div className="section-head explore-header">
          <h2>Explore Our Products</h2>

          <div className="explore-arrows">
            <button type="button" className="arrow-btn">
              <FiArrowLeft />
            </button>
            <button type="button" className="arrow-btn">
              <FiArrowRightIcon />
            </button>
          </div>
        </div>

        <div className="explore-products-grid">
          {products.slice(0, 8).map((product, index) => (
            <div className="flash-card explore-card" key={product.id}>
              <div className="flash-image-box explore-image-box">
                {(index === 0 || index === 4 || index === 6) && (
                  <span className="explore-badge">NEW</span>
                )}

                <div className="flash-icons">
                  <button type="button" className="flash-icon-btn">
                    <FiHeart />
                  </button>
                  <button type="button" className="flash-icon-btn">
                    <FiEye />
                  </button>
                </div>

                <img
                  src={product.image}
                  alt={product.title}
                  className="flash-product-image"
                />

                <button
                  type="button"
                  className="add-cart-btn"
                  onClick={() => handleAddToCart(product)}
                >
                  Add To Cart
                </button>
              </div>

              <div className="flash-card-body">
                <h3>{product.title}</h3>

                <div className="flash-prices">
                  <span className="new-price">${product.price}</span>
                </div>

                <div className="flash-rating">
                  <div className="star filled">★★★★★</div>
                  <span className="rating-count">
                    ({Math.floor(product.rating.rate * 20)})
                  </span>
                </div>

                <div className="explore-colors">
                  <span className="color-dot color-black"></span>
                  <span className="color-dot color-red"></span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="explore-btn-wrap">
          <button className="explore-view-all">View All Products</button>
        </div>
      </section>

      <section className="home-section featured-section">
        <div className="section-tag">
          <span className="section-tag-box"></span>
          <p>Featured</p>
        </div>

        <div className="featured-header">
          <h2>New Arrival</h2>
        </div>

        <div className="featured-grid">
          <div className="featured-left-card">
            <img
              src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=900&q=80"
              alt="PlayStation 5"
            />
            <div className="featured-overlay">
              <h3>PlayStation 5</h3>
              <p>Black and White version of the PS5 coming out on sale.</p>
              <a href="/">Shop Now</a>
            </div>
          </div>

          <div className="featured-right-side">
            <div className="featured-right-top">
              <img
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80"
                alt="Women's Collections"
              />
              <div className="featured-overlay">
                <h3>Women’s Collections</h3>
                <p>Featured woman collections that give you another vibe.</p>
                <a href="/">Shop Now</a>
              </div>
            </div>

            <div className="featured-right-bottom">
              <div className="featured-small-card">
                <img
                  src="https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=700&q=80"
                  alt="Speakers"
                  className="smth"
                />
                <div className="featured-overlay">
                  <h3>Speakers</h3>
                  <p>Amazon wireless speakers</p>
                  <a href="/">Shop Now</a>
                </div>
              </div>

              <div className="featured-small-card">
                <img
                  src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80"
                  alt="Perfume"
                />
                <div className="featured-overlay">
                  <h3>Perfume</h3>
                  <p>GUCCI INTENSE OUD EDP</p>
                  <a href="/">Shop Now</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="service-features">
          <div className="service-card">
            <div className="service-icon-wrap">
              <div className="service-icon">🚚</div>
            </div>
            <h4>FREE AND FAST DELIVERY</h4>
            <p>Free delivery for all orders over $140</p>
          </div>

          <div className="service-card">
            <div className="service-icon-wrap">
              <div className="service-icon">🎧</div>
            </div>
            <h4>24/7 CUSTOMER SERVICE</h4>
            <p>Friendly 24/7 customer support</p>
          </div>

          <div className="service-card">
            <div className="service-icon-wrap">
              <div className="service-icon">✅</div>
            </div>
            <h4>MONEY BACK GUARANTEE</h4>
            <p>We return money within 30 days</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
