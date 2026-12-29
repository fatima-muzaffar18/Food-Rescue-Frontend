import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { ArrowRight, HeartHandshake, Leaf, Users } from "lucide-react";

function Home() {

    const { user } = useSelector((state) => state.auth);

    return (

        <>

            <section className="hero">

                <div className="hero-content">

                    <span className="hero-label">
                        <Leaf size={17} /> SHARE FOOD. SPREAD HOPE.
                    </span>

                    <h1>
                        Reduce Food Waste,
                        <span> Feed Those in Need.</span>
                    </h1>

                    <p>
                        Food Rescue connects food donors with people
                        and organizations who need food.

                        Together, we can reduce food waste and
                        build a caring community.
                    </p>

                    <div className="hero-buttons">

                        <Link
                            to={user ? "/profile" : "/signup"}
                            className="primary-btn"
                        >
                            {user ? "My Profile" : "Get Started"}
                            <ArrowRight size={18} />
                        </Link>

                        <a href="#about" className="secondary-btn">
                            Learn More
                        </a>

                    </div>

                </div>

                <div className="hero-image">

                    <img
                        src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85"
                        alt="Fresh vegetables and food"
                    />

                </div>

            </section>

            <section className="features" id="about">

                <div className="section-title">

                    <span>ABOUT FOOD RESCUE</span>

                    <h2>
                        Good Food Deserves
                        <span> A Good Purpose</span>
                    </h2>

                    <p>
                        Our platform helps people share surplus food
                        instead of wasting it.
                    </p>

                </div>

                <div className="feature-cards">

                    <div className="feature-card">
                        <Leaf size={35} />
                        <h3>Reduce Food Waste</h3>
                        <p>
                            Help save fresh and surplus food from being wasted.
                        </p>
                    </div>

                    <div className="feature-card">
                        <HeartHandshake size={35} />
                        <h3>Help People</h3>
                        <p>
                            Connect food donors with people who need support.
                        </p>
                    </div>

                    <div className="feature-card">
                        <Users size={35} />
                        <h3>Build Community</h3>
                        <p>
                            Work together for a better and caring society.
                        </p>
                    </div>

                </div>

            </section>

            <section className="how-section" id="how-it-works">

                <div className="section-title">

                    <span>HOW IT WORKS</span>

                    <h2>Simple Steps, <span>Real Impact</span></h2>

                </div>

                <div className="steps">

                    <div>
                        <strong>01</strong>
                        <h3>Create Account</h3>
                        <p>Register as a Donor or Receiver.</p>
                    </div>

                    <div>
                        <strong>02</strong>
                        <h3>Share Food</h3>
                        <p>Donors share details about available food.</p>
                    </div>

                    <div>
                        <strong>03</strong>
                        <h3>Request Food</h3>
                        <p>Receivers can find and request food.</p>
                    </div>

                    <div>
                        <strong>04</strong>
                        <h3>Make an Impact</h3>
                        <p>Help food reach the people who need it.</p>
                    </div>

                </div>

            </section>

        </>

    );
}

export default Home;