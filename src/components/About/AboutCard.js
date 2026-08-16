import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Kriti Pandey</span>{" "}
            from <span className="purple">Sultanpur, Uttar Pradesh</span>.
            <br />
            I’m currently working as an{" "}
            <span className="purple">AI/ML Intern</span> at{" "}
            <span className="purple">Rungta Ventures</span>.
            <br />I hold a B.Tech from{" "}
            <span className="purple">NIT Jamshedpur</span>.
            <br />
            <br />
            Outside of coursework, I love engaging in activities that keep me
            creative and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Building things people actually find useful 🚀
            </li>
            <li className="about-activity">
              <ImPointRight /> Exploring LLMs, Agentic AI, and GenAI 🤖
            </li>
            <li className="about-activity">
              <ImPointRight /> Shipping something new on a regular basis 🛠️
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Kriti</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
