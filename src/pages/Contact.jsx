import "../styles/Contact.css"
function Contact(){
    return(
        <div className="contact-page">
            <section className="banner">
                <h1>Contact Us</h1>
                <p>
                    Get in touch with us for training, courses
                    and placement assistance.
                </p>
            </section>

            <section className="contact-section">
                <div className="contact-left">
                    <h2>Get in Touch</h2>
                    <p>
                        We are here to help you build your IT career. 
                    </p>
                    
                    <div className="contact-info">
                        <h3>Address</h3>
                        <p>Nagpur, Maharashtra </p>

                        <h3>Phone</h3>
                        <p>9874521306</p>

                        <h3>Email</h3>
                        <p>trainigcenter@gmail.com</p>
                    </div>
                </div>

                <div className="contact-right">
                    <form action="">
                        <input type="text" placeholder="Enter your name"/>
                        <input type="email" placeholder="Enter your email" />
                        <input type="text" placeholder="Enter subject" />
                        <textarea rows="5" placeholder="Enter message"></textarea>
                        <button type="submit">Send Message</button>
                    </form>
                </div>
            </section>
        </div>
    )
}

export default Contact