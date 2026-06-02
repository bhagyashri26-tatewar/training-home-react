import '../styles/Home.css'
function Home(){
    return(
        <div>
            <section className="hero">
                <div className="hero-left">
                    <h1>Learn IT Skills & Build Career</h1>

                    <p>
                        Professional Training in Web Development,
                        React,Php,JS,Laravel and Python.
                    </p>

                    <button>Join Now</button>
                </div>

                <div className="hero-right">
                    <img  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Training"/>
                </div>
            </section>

            <section className="courses">
                <h2>Popular Courses</h2>
                <div className="course-container">
                    <div className="course-card">
                        <h3>React</h3>
                        <p>3 Months Training</p>
                        <button>Enroll Now</button>
                    </div>

                    <div className="course-card">
                        <h3>Php & Laravel</h3>
                        <p>4 Months Training</p>
                        <button>Enroll Now</button>
                    </div>

                    <div className="course-card">
                        <h3>Java Full Stack</h3>
                        <p>6 Months Training</p>
                        <button>Enroll Now</button>
                    </div>
                </div>
            </section>

            <section className="why">
                <h2>Why Choose Us</h2>
                <div className="why-box">
                    <div className="why-card">
                        <h3>Expert Trainers</h3>
                    </div>

                    <div className="why-card">
                        <h3>Live Projects</h3>
                    </div>

                    <div className="why-card">
                        <h3>Placement Support</h3>
                    </div>
                    
                </div>
            </section>
            
        </div>
    )
}

export default Home