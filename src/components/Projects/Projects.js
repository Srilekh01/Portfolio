import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import neurovision from "../../Assets/Projects/neurovision.svg";
import gridlock from "../../Assets/Projects/gridlock.svg";
import multiagent from "../../Assets/Projects/multiagent.svg";
import zetachatbot from "../../Assets/Projects/zetachatbot.svg";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={neurovision}
              isBlog={false}
              title="NeuroVision AI"
              description="End-to-end AI system for automated brain MRI classification, explainability, and AI-assisted radiology reporting. Fine-tuned DenseNet-121 classifies scans into glioma, meningioma, pituitary tumor, or no tumor, with Grad-CAM heatmaps for explainability and an LLM (Groq) that drafts structured, guardrail-checked radiology reports. Served via a FastAPI backend with prediction history (SQLAlchemy) and a Streamlit frontend, containerized with Docker and deployed on Railway + Streamlit Community Cloud."
              ghLink="https://github.com/KritiSankrityayan677/Advanced-AI-Medical-Intelligence-Platform"
              demoLink="https://neurovision-ai.streamlit.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={gridlock}
              isBlog={false}
              title="GridLock — Event Traffic Intelligence"
              description="AI system that predicts event-driven traffic congestion in Bengaluru before it happens and recommends officer/barricade placement. Two LightGBM models separate normal traffic from event-caused delta, using graph-hop distance from the event and betweenness centrality to localize impact. A BPR traffic simulation and greedy submodular optimizer evaluate interventions, and a post-event learning loop retrains the model on measured outcomes, improving RMSE by 19% over 5 real events. Built for Flipkart GRID 2026 on real Bengaluru ASTraM incident data."
              ghLink="https://github.com/KritiSankrityayan677/GridLock-Event-Driven-Traffic-Decision-Intelligence"
              demoLink="https://gridlock-event-srikrit.streamlit.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={multiagent}
              isBlog={false}
              title="Multiagent Analyzer"
              description="Autonomous multi-agent system built with CrewAI, LangChain, and Mistral AI that turns a single topic into a fully researched, written article. A 4-agent crew (Market Analyst, Social Scout, Content Strategist, Copywriter) runs a sequential pipeline: market research, real-time sentiment analysis via a custom Hugging Face Transformers tool, and final copywriting. Results are presented in a Streamlit dashboard with Plotly sentiment charts and word clouds."
              ghLink="https://github.com/KritiSankrityayan677/Multiagent_Analyzer"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={zetachatbot}
              isBlog={false}
              title="Zeta Chatbot"
              description="A RAG-based chatbot with multi-intent and multi-layered response handling, built in Python with a modular 'brain' and memory architecture for retrieval-augmented reasoning."
              ghLink="https://github.com/KritiSankrityayan677/My-Zeta-Chatbot"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
