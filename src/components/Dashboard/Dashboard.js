import React from "react";
import Navbar from "../Navbar/Navbar";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-page">
      <Navbar />

      <main className="dashboard-main">
        <section className="dashboard-hero">
          <div className="hero-copy">
            <p className="eyebrow">Job application dashboard</p>
            <h1>Your application status</h1>
            <p>
              Keep track of your submitted roles, progress, and next steps in a simple view.
            </p>
          </div>

          <div className="hero-cards">
            <article className="hero-card">
              <span>5</span>
              <p>Jobs applied</p>
            </article>
            <article className="hero-card">
              <span>2</span>
              <p>Interviews scheduled</p>
            </article>
            <article className="hero-card">
              <span>1</span>
              <p>Offers pending</p>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
