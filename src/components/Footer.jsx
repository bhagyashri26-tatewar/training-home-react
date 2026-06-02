import "../styles/Footer.css"
function Footer(){
    return(
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-box">
                    <h2>Training Home</h2>
                    <p>
                        Professional IT Training Institute for 
                        web development, React JS, PHP, 
                        Laravel and Full Stack Development.
                    </p>
                </div>

                <div className="footer-box">
                    <h2>Quick-Links</h2>
                    <ul>
                        <li>Home</li>
                        <li>About</li>
                        <li>Services</li>
                        <li>Contact</li>
                    </ul>
                </div>

                <div className="footer-box">
                    <h2>Contact-Info</h2>
                    <p>Nagpur, Maharashtra</p>
                    <p>9874521306</p>
                    <p>trainingcenter@gmail.com</p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>
                    @2026 Training Home | All Rights Reserved
                </p>
            </div>
        </footer>
    )
}

export default Footer