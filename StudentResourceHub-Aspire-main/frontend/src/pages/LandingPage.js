import React from "react";
import "./LandingPage.css";
import Header from "./Header";
import img from "../Images/img1.png"

function LandingPage() {
    return (
        <div className="landing-page">
             <Header /> 
            <section className="hero">
                <div className="hero-text">
                    <h1>All Your Study Resources in One Place</h1>
                    <p>
                        Access notes, books, question papers, and connect with your
                        peers—all in a single hub built for students.
                    </p>
                    <button className="cta-btn">Get Started</button>
                </div>
                <div className="hero-image">
                    <img style={{width:'100%'}} src={img} alt="Study Resourses" />
                </div>
            </section>

            <section className="why-us">
                <h2>Why Choose Us?</h2>
                <div className="cards">
                    <div className="card">
                        <h3>Smart Search & Filters</h3>
                        <p>Quickly find exactly what you’re looking for with smart filters.</p>
                    </div>
                    <div className="card">
                        <h3>Ratings & Reviews</h3>
                        <p>See what other students say before choosing your resources.</p>
                    </div>
                    <div className="card">
                        <h3>Multi-Type Resources</h3>
                        <p>Notes, books, question papers, and more in one platform.</p>
                    </div>
                    <div className="card">
                        <h3>Community Interaction</h3>
                        <p>Collaborate, share, and learn with peers like never before.</p>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <p>© 2025 Student Resource Hub. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default LandingPage;
