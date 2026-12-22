import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";
import {
  TbBrain,
  TbSparkles,
  TbServer,
  TbDatabase,
  TbCode,
  TbTool,
} from "react-icons/tb";
import "./styles/TechStack.css";

const textureLoader = new THREE.TextureLoader();
const imageUrls = [
  "/images/react2.webp",
  "/images/next2.webp",
  "/images/node2.webp",
  "/images/express.webp",
  "/images/mongo.webp",
  "/images/mysql.webp",
  "/images/typescript.webp",
  "/images/javascript.webp",
];
const textures = imageUrls.map((url) => textureLoader.load(url));

const sphereGeometry = new THREE.SphereGeometry(1, 28, 28);

const SPHERE_COUNT = 20;
const spheres = [...Array(SPHERE_COUNT)].map((_, i) => ({
  scale: [0.7, 1, 0.8, 1, 1][Math.floor(Math.random() * 5)],
  materialIndex: i % 8,
}));

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);

  useFrame((_state, delta) => {
    if (!isActive) return;
    delta = Math.min(0.1, delta);
    const impulse = vec
      .copy(api.current!.translation())
      .normalize()
      .multiply(
        new THREE.Vector3(
          -50 * delta * scale,
          -150 * delta * scale,
          -50 * delta * scale
        )
      );

    api.current?.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={[r(20), r(20) - 25, r(20) - 10]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);

  useFrame(({ pointer, viewport }) => {
    if (!isActive) return;
    const targetVec = vec.lerp(
      new THREE.Vector3(
        (pointer.x * viewport.width) / 2,
        (pointer.y * viewport.height) / 2,
        0
      ),
      0.2
    );
    ref.current?.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const skillCategories = [
  {
    title: "GenAI & Agentic AI",
    icon: <TbBrain />,
    desc: "LLM agents, tool calling, structured outputs, human-in-the-loop graphs, and local inference.",
    skills: [
      { name: "LLMs", primary: true },
      { name: "RAG", primary: true },
      { name: "LangGraph", primary: true },
      { name: "LangChain", primary: true },
      { name: "LlamaIndex", primary: false },
      { name: "Prompt Engineering", primary: true },
      { name: "Tool Calling", primary: true },
      { name: "Pydantic", primary: true },
      { name: "Guardrails", primary: false },
      { name: "Evaluation", primary: false },
      { name: "PEFT (LoRA/QLoRA)", primary: false },
      { name: "Ollama / llama.cpp", primary: false },
    ],
  },
  {
    title: "ML & Deep Learning",
    icon: <TbSparkles />,
    desc: "Computer vision, medical imaging architectures, explainability, and rigorous evaluation.",
    skills: [
      { name: "PyTorch", primary: true },
      { name: "TensorFlow", primary: true },
      { name: "Keras", primary: false },
      { name: "Scikit-learn", primary: true },
      { name: "OpenCV", primary: false },
      { name: "DenseNet-121", primary: true },
      { name: "ResNet-50", primary: false },
      { name: "Grad-CAM", primary: true },
      { name: "Data Preprocessing", primary: false },
      { name: "Model Evaluation", primary: false },
    ],
  },
  {
    title: "Backend, Cloud & Web",
    icon: <TbServer />,
    desc: "Containerized APIs, serverless cloud platforms, and responsive modern web frontends.",
    skills: [
      { name: "FastAPI", primary: true },
      { name: "Flask", primary: false },
      { name: "REST APIs", primary: true },
      { name: "Docker", primary: true },
      { name: "GCP (Cloud Run, Vertex AI)", primary: true },
      { name: "Render", primary: true },
      { name: "React", primary: true },
      { name: "Next.js", primary: false },
      { name: "Vite", primary: false },
      { name: "Tailwind CSS", primary: false },
    ],
  },
  {
    title: "Vector Stores & Retrieval",
    icon: <TbDatabase />,
    desc: "Semantic indexing, dense vector embeddings, and low-latency document retrieval.",
    skills: [
      { name: "Pinecone", primary: true },
      { name: "Milvus", primary: false },
      { name: "FAISS", primary: true },
      { name: "Embeddings", primary: true },
      { name: "Document Indexing", primary: false },
    ],
  },
  {
    title: "Languages & Data",
    icon: <TbCode />,
    desc: "Core programming languages and tabular data manipulation for ML and full-stack apps.",
    skills: [
      { name: "Python", primary: true },
      { name: "Pandas", primary: true },
      { name: "NumPy", primary: true },
      { name: "SQL", primary: true },
      { name: "JavaScript", primary: false },
      { name: "TypeScript", primary: true },
      { name: "HTML/CSS", primary: false },
    ],
  },
  {
    title: "Tooling & Engineering",
    icon: <TbTool />,
    desc: "Version control, automated testing, interactive 3D web experiences, and documentation.",
    skills: [
      { name: "Git & GitHub", primary: true },
      { name: "pytest", primary: true },
      { name: "Jupyter Notebook", primary: false },
      { name: "AI-Assisted Workflows", primary: false },
      { name: "Technical Documentation", primary: false },
      { name: "Three.js / R3F", primary: false },
      { name: "GSAP", primary: false },
    ],
  },
];

const TechStack = () => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.getElementById("techstack");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setIsActive(rect.top < window.innerHeight && rect.bottom > 0);
    };

    const clickCleanups: Array<() => void> = [];
    document.querySelectorAll(".header a").forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      const onClick = () => {
        const interval = setInterval(handleScroll, 10);
        setTimeout(() => clearInterval(interval), 1000);
      };
      element.addEventListener("click", onClick);
      clickCleanups.push(() => element.removeEventListener("click", onClick));
    });

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clickCleanups.forEach((fn) => fn());
    };
  }, []);

  const materials = useMemo(() => {
    return textures.map(
      (texture) =>
        new THREE.MeshPhysicalMaterial({
          map: texture,
          emissive: "#ffffff",
          emissiveMap: texture,
          emissiveIntensity: 0.3,
          metalness: 0.5,
          roughness: 1,
          clearcoat: 0.1,
        })
    );
  }, []);

  return (
    <div className="techstack" id="techstack">
      <div className="techstack-container">
        <div className="techstack-header">
          <h2 className="techstack-title">
            My <span>Tech Stack</span>
          </h2>
          <p className="techstack-subtitle">
            Python, PyTorch, Scikit-learn, LLMs, RAG, LangChain, LangGraph,
            FastAPI, Docker, and cloud-deployed AI applications.
          </p>
        </div>

        <div className="techstack-grid">
          {skillCategories.map((cat, i) => (
            <div className="techstack-card" key={i}>
              <div className="card-top">
                <div className="card-icon">{cat.icon}</div>
                <h3 className="card-title">{cat.title}</h3>
              </div>
              <p className="card-desc">{cat.desc}</p>
              <div className="card-badges">
                {cat.skills.map((skill, j) => (
                  <span
                    key={j}
                    className={`tech-badge ${
                      skill.primary ? "tech-badge-primary" : ""
                    }`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="physics-wrapper">
          <div className="physics-header">
            <span className="physics-dot"></span>
            <span>
              Interactive 3D Physics Simulation &bull; Drag or Bump the Spheres
            </span>
          </div>
          <div className="physics-canvas-container">
            <Canvas
              shadows
              dpr={[1, 1.5]}
              gl={{
                alpha: true,
                stencil: false,
                depth: false,
                antialias: false,
                powerPreference: "high-performance",
              }}
              camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
              onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
              className="tech-canvas"
              frameloop={isActive ? "always" : "demand"}
            >
              <ambientLight intensity={1} />
              <spotLight
                position={[20, 20, 25]}
                penumbra={1}
                angle={0.2}
                color="white"
                castShadow
                shadow-mapSize={[512, 512]}
              />
              <directionalLight position={[0, 5, -4]} intensity={2} />
              <Physics gravity={[0, 0, 0]}>
                <Pointer isActive={isActive} />
                {spheres.map((props, i) => (
                  <SphereGeo
                    key={i}
                    {...props}
                    material={materials[props.materialIndex]}
                    isActive={isActive}
                  />
                ))}
              </Physics>
              <Environment
                files="/models/char_enviorment.hdr"
                environmentIntensity={0.5}
                environmentRotation={[0, 4, 2]}
              />
              <EffectComposer enableNormalPass={false}>
                <N8AO color="#0f002c" aoRadius={2} intensity={1.15} />
              </EffectComposer>
            </Canvas>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechStack;
