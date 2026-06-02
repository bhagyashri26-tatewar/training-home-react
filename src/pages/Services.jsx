import "../styles/Services.css"
function Services(){
    return(
       <div className="services-page">
            <section className="services-banner">
                <h1>Our Services</h1>
                <p>
                    We provide professional IT training services 
                    for students and working professionals.
                </p>
            </section>

            <section className="services-section">
                <div className="service-card">
                    <h2>Web Development</h2>
                    <p>
                        Learn HTML, CSS, JavaScript, React-JS,
                        PHP, Laravel and live projects.
                    </p>
                    <button>Learn More</button>
                </div>

                <div className="service-card">
                    <h2>Full-Stack Training</h2>
                    <p>
                        Complete frontend and backend Development
                        training with practical implementation.
                    </p>
                    <button>Learn More</button>
                </div>

                <div className="service-card">
                    <h2>Live Projects</h2>
                    <p>
                        Work on real-time projects to gain
                        industry-level practical experience.
                    </p>
                    <button>Learn More</button>
                </div>

                <div className="service-card">
                    <h2>Placement Support</h2>
                    <p>
                        Resume preparation, interview guidance
                        and placement assistance for students.
                    </p>
                    <button>Leaarn More</button>
                </div>

                <div className="service-card">
                    <h2>Certification</h2>
                    <p>
                        Get professional course completion
                        certificates after training.    
                    </p>
                    <button>Learn More</button>
                </div>

                <div className="service-card">
                    <h2>Online Classes</h2>
                    <p>
                        Attend flexible online training sessions 
                        from anywhere.
                    </p>
                    <button>Learn More</button>
                </div>

            </section>
       </div>
    )
}

export default Services