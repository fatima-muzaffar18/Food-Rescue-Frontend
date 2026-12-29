import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";

function Footer() {

    return (

        <footer className="footer">

            <div className="footer-container">

                <div className="footer-about">

                    <h2>
                        <Leaf size={23} />
                        Food<span>Rescue</span>
                    </h2>

                    <p>
                        Reducing food waste and connecting surplus food
                        with people who need it.
                    </p>

                </div>

                <div>

                    <h3>Quick Links</h3>

                    <Link to="/">Home</Link>
                    <Link to="/signup">Signup</Link>
                    <Link to="/login">Login</Link>

                </div>

                <div>

                    <h3>Contact</h3>

                    <p>Lahore, Pakistan</p>
                    <p>support@foodrescue.com</p>

                </div>

            </div>

            <div className="footer-bottom">
                © {new Date().getFullYear()} Food Rescue. All Rights Reserved.
            </div>

        </footer>

    );
}

export default Footer;