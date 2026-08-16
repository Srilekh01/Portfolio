import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I’m an AI/ML Engineer who loves turning ideas into intelligent,
              real-world systems. Over time, I’ve explored several
              technologies and found my passion in building models and
              applications that people actually find useful.
              <br />
              <br />
              I’m proficient in
              <i>
                <b className="purple"> Python, C++, and JavaScript </b>
              </i>
              — and I enjoy working across the full ML pipeline, from data to
              deployment.
              <br />
              <br />
              My key areas of interest include
              <i>
                <b className="purple">
                  {" "}
                  Machine Learning, Deep Learning, and Generative AI,{" "}
                </b>
              </i>
              along with building Agentic AI systems and exploring LLM
              fine-tuning.
              <br />
              <br />
              Whenever possible, I love building projects with
              <b className="purple"> Transformers </b> and frameworks like{" "}
              <i>
                <b className="purple">LangChain</b> and{" "}
                <b className="purple">LangGraph</b>.
              </i>
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
