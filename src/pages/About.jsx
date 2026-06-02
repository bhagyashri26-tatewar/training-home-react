import '../styles/About.css'
function About(){
    return(
        <div className="about-page">
           <section className="about-banner">
            <h1>About Us</h1>
            <p>
                We help students to build successful IT careers
                through professional training and live projects.
            </p>
           </section>

           <section className="about-section">
            <div className="about-left">
                <img 
               src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            alt="About Training"
                />
            </div>

            <div className="about-right">
                <h2>Who We Are</h2>
                <p>
                    Training Home is a professional IT Training Institute 
                    providing industry-ready courses in Web Development,
                    React-JS, PHP, Laravel, Java Full Stack and more.
                </p>

                <p>
                    Our mission is to help students gain practical 
                    knowledge through live projects and real-world 
                    experience.
                </p>

                <button>Explore Courses</button>
            </div>
           </section>

           <section className="vision-section">
                <div className="vision-card">
                    <h2>Our Vision</h2>
                    <p>
                        To become one of the best IT Training Institutes
                        helping students to achieve career.
                    </p>
                </div>
                <div className="vision-card">
                    <h2>Our Mission</h2>
                    <p>
                        To provide affordable and practical IT training
                        with placement support.
                    </p>
                </div>
           </section>

           <section className="achievement-section">
            <h2>Our Achievements</h2>
            <div className="achievement-box">
                <div className="achievement-card">
                    <h1>500+</h1>
                    <p>Students Trained</p>
                </div>
                <div className="achievement-card">
                    <h1>100+</h1>
                    <p>Placements</p>
                </div>
                <div className="achievement-card">
                    <h1>10+</h1>
                    <p>Professional Courses</p>
                </div>
            </div>
           </section>
        </div>
    )
}

export default About