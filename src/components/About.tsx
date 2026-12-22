import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title about-eyebrow">About Me</h3>
        <p className="para about-summary">
          2026 Computer Engineering graduate and AI/ML intern building production
          LLM agents, RAG pipelines, and full-stack ML applications with Python,
          PyTorch, LangChain, LangGraph, FastAPI, Docker, and React. Delivered a
          live human-in-the-loop Talent Market Scout agent with tool calling and
          a 15-label chest X-ray platform with Grad-CAM (published in IRJMETS).
          Immediate joiner near Mumbai, passionate about Agentic AI and
          real-world AI systems.
        </p>
        <p className="about-funfact">
          Fun fact — I share my exact birthday (March 26) with Google co-founder
          Larry Page.
        </p>
      </div>
    </div>
  );
};

export default About;
