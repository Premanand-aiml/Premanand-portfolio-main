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
                <h4>Freelance AI/ML Developer</h4>
                <h5>Self-Employed</h5>
              </div>
              <h3>2024 - PRESENT</h3>
            </div>
            <p>
              Build and deploy end-to-end machine learning systems from theoretical concept to production, focusing on 
              computer vision and web-based AI applications. Work directly with clients to translate complex
              requirements into functional algorithmic solutions.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Engineering in CS</h4>
                <h5>Mumbai University</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Expected Graduation: June 2026. Relevant Coursework: Data Structures, Algorithms, 
              Database Management Systems, Machine Learning, Computer Vision, Artificial Intelligence.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
