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
                <h4>AI/ML Engineer Intern</h4>
                <h5>QSpiders, Thane, Maharashtra</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Built and tested LLM, RAG, data preprocessing, and API integration
              components in Python. Applied ML/DL workflows, model evaluation,
              and clean-code practices across structured projects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Web & Software Developer</h4>
                <h5>Independent</h5>
              </div>
              <h3>2025 - 2026</h3>
            </div>
            <p>
              Designed and deployed custom websites, dashboards, and business
              workflows for CT Solar, The People's Post, Shape N Size Gym, and
              Dr. Sathe's ENT Clinic. Owned requirements, implementation, and
              deployment, strengthening client communication.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Published Research (Co-Author)</h4>
                <h5>IRJMETS Journal</h5>
              </div>
              <h3>APR 2026</h3>
            </div>
            <p>
              Co-authored "Deep Learning-Based Pneumonia Detection from Chest
              X-Rays Using DenseNet-121" in IRJMETS (Apr 2026). Achieved 94.75%
              sensitivity, 83.11% specificity, and 0.9235 AUC on 3,000 held-out
              images from a 20,216-image dataset.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.E. Computer Engineering</h4>
                <h5>Mumbai University (WIET)</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Watumull Institute of Electronics Engineering & Computer
              Technology, University of Mumbai. Semester 8 SGPI: 8.33/10.0.
              Certifications: TNS India Foundation, MSME (AI & Data Science, AI
              in Healthcare), IDEMI Mumbai (Jul 2026), Kaggle AI Agent Workshop.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
