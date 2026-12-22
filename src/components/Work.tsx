import { useState, useCallback, useRef } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward, MdArrowOutward } from "react-icons/md";
import { FaGithub } from "react-icons/fa6";
import { TbFileText } from "react-icons/tb";

type ProjectImage = {
  src: string;
  label: string;
};

type Project = {
  title: string;
  category: string;
  summary: string;
  tools: string;
  images?: ProjectImage[];
  link?: string;
  code?: string;
  paper?: string;
  highlights?: string[];
};

const projects: Project[] = [
  {
    title: "Talent Market Scout Agent (TASK1)",
    category: "Agentic AI & Tool Calling • 2026",
    summary:
      "LangGraph StateGraph agent that turns a hiring request into an evidence-backed talent market brief from live Adzuna job postings — with human-in-the-loop interrupt()/Command(resume=) clarification, bounded 2-retry search loop, deduplication, batched analysis of up to 200 postings, salary normalization, Pydantic-validated JSON/Markdown outputs, and 27 automated tests.",
    tools: "LangGraph, LangChain, FastAPI, Adzuna REST API, Pydantic, Render",
    images: [
      { src: "/images/talent-scout-dashboard.png", label: "Brief Dashboard" },
      { src: "/images/talent-scout-home.jpg", label: "Agent Input UI" },
    ],
    link: "https://task1-sfn3.onrender.com",
    code: "https://github.com/Premanand-aiml/TASK1",
  },
  {
    title: "Pneumonia Detection — Multi-Pathology Chest X-Ray AI",
    category: "Deep Learning & Published Research • 2025 – 2026",
    summary:
      "Fine-tuned DenseNet-121 for 15-label chest X-ray pathology detection on 20,216 images, achieving 94.75% sensitivity, 83.11% specificity, and 0.9235 AUC on 3,000 held-out scans. Features Grad-CAM heatmaps, DICOM/PNG/JPG single & batch screening, downloadable PDF reports, and Docker deployment on Render. Co-authored paper in IRJMETS (Apr 2026).",
    tools: "PyTorch, DenseNet-121, Grad-CAM, FastAPI, React, Docker, Render",
    images: [
      { src: "/images/pneumonia-detail.jpg", label: "Grad-CAM Analysis" },
      { src: "/images/pneumonia-home.jpg", label: "Suite Home" },
    ],
    link: "https://pneumonia-detection-8l1f.onrender.com",
    code: "https://github.com/Premanand-aiml/pneumonia-detection",
    paper:
      "https://irjmets.com/paperdetail.php?paperId=beae9a5e7e0e51ba28a5889f383afa76",
  },
  {
    title: "AI Auto-Editor, ClipForge & AI Wonderland",
    category: "AI Tools & Interactive Learning • 2026",
    summary:
      "Built and deployed an AI auto-editor, a browser-based video clipper (ClipForge), and an interactive AI learning platform (AI Wonderland) designed for students aged 8–14.",
    tools: "Python, TypeScript, React, Next.js, Netlify",
    highlights: [
      "AI Auto-Editor — automated editing workflow",
      "ClipForge — browser-based video clipper",
      "AI Wonderland — interactive AI learning for ages 8–14",
    ],
    link: "https://thermocol.netlify.app",
  },
  {
    title: "Shape N Size Gym & Freelance Client Solutions",
    category: "Freelance Web & Software • 2025 – 2026",
    summary:
      "Designed and deployed custom websites, dashboards, and business workflows for CT Solar, The People's Post, Shape N Size Gym, and Dr. Sathe's ENT Clinic — owning requirements, implementation, and deployment end-to-end.",
    tools: "React, REST APIs, Dashboards, Responsive UI, Netlify / Vercel",
    images: [{ src: "/images/gym.png", label: "Shape N Size Gym" }],
    link: "https://shape-n-size-gym.netlify.app/",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [activeShot, setActiveShot] = useState<Record<number, number>>({});
  const touchStartX = useRef<number | null>(null);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goToNext();
      else goToPrev();
    }
    touchStartX.current = null;
  };

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Desktop Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div
            className="carousel-track-container"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => {
                const shotIndex = activeShot[index] ?? 0;
                const currentImage = project.images?.[shotIndex];

                return (
                  <div className="carousel-slide" key={index}>
                    <div className="carousel-content">
                      <div className="carousel-info">
                        <div className="carousel-number">
                          <h3>0{index + 1}</h3>
                        </div>
                        <div className="carousel-details">
                          <h4>{project.title}</h4>
                          <p className="carousel-category">
                            {project.category}
                          </p>
                          <p className="carousel-summary">{project.summary}</p>
                          <div className="carousel-tools">
                            <span className="tools-label">Tools & Stack</span>
                            <p>{project.tools}</p>
                          </div>
                          <div className="carousel-actions">
                            {project.link && (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-cursor="disable"
                                className="carousel-action-btn carousel-action-primary"
                              >
                                Live Demo <MdArrowOutward />
                              </a>
                            )}
                            {project.code && (
                              <a
                                href={project.code}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-cursor="disable"
                                className="carousel-action-btn"
                              >
                                <FaGithub /> Code
                              </a>
                            )}
                            {project.paper && (
                              <a
                                href={project.paper}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-cursor="disable"
                                className="carousel-action-btn"
                              >
                                <TbFileText /> Paper
                              </a>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="carousel-image-wrapper">
                        {currentImage ? (
                          <div className="carousel-shot-group">
                            <WorkImage
                              image={currentImage.src}
                              alt={`${project.title} — ${currentImage.label}`}
                              link={project.link}
                            />
                            {project.images && project.images.length > 1 && (
                              <div className="shot-switcher">
                                {project.images.map((shot, sIdx) => (
                                  <button
                                    key={sIdx}
                                    type="button"
                                    className={`shot-pill ${
                                      sIdx === shotIndex ? "shot-pill-active" : ""
                                    }`}
                                    onClick={() =>
                                      setActiveShot((prev) => ({
                                        ...prev,
                                        [index]: sIdx,
                                      }))
                                    }
                                    data-cursor="disable"
                                  >
                                    {shot.label}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          <a
                            className="project-preview-card"
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="disable"
                          >
                            <div className="preview-card-badge">
                              Live on Netlify
                            </div>
                            <h5>{project.title}</h5>
                            {project.highlights && (
                              <ul>
                                {project.highlights.map((item, hIdx) => (
                                  <li key={hIdx}>{item}</li>
                                ))}
                              </ul>
                            )}
                            <span className="preview-card-cta">
                              Visit thermocol.netlify.app <MdArrowOutward />
                            </span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Controls Row (Arrows visible below slide on mobile + Dots) */}
          <div className="carousel-controls-row">
            <button
              className="carousel-arrow-mobile"
              onClick={goToPrev}
              aria-label="Previous project"
            >
              <MdArrowBack />
            </button>
            <div className="carousel-dots">
              {projects.map((_, index) => (
                <button
                  key={index}
                  className={`carousel-dot ${
                    index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to project ${index + 1}`}
                  data-cursor="disable"
                />
              ))}
            </div>
            <button
              className="carousel-arrow-mobile"
              onClick={goToNext}
              aria-label="Next project"
            >
              <MdArrowForward />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
