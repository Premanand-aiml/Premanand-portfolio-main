import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Web & AI Developer</h4>
                <h5>Self-Employed</h5>
              </div>
              <h3>2024 - PRESENT</h3>
            </div>
            <p>
              Designed and deployed 5+ client solutions spanning medical diagnostics, fitness tracking, and clinic management.
              Built custom AI chatbot integrations and engineered responsive web applications achieving 95+ Lighthouse scores.
              Managed complete project lifecycle from requirements analysis to cloud deployment.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Published Researcher</h4>
                <h5>IRJMETS Journal</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Published peer-reviewed research paper on "Pneumonia Detection using CNNs" in IRJMETS.
              Detailed an iterative deep learning pipeline achieving 85%+ diagnostic accuracy on chest X-ray classification.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Engineering in CS</h4>
                <h5>Mumbai University (WIET)</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Expected Graduation: June 2026 | 7.0 CGPA (First Class). Relevant Coursework: Machine Learning,
              Computer Vision, Deep Learning, Data Structures & Algorithms, DBMS, OOP, Software Engineering.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
