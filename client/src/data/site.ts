const baseUrl = import.meta.env.VITE_BASE_URL || "";

export const profile = {
  name: "Raghav Rawat",
  role: "Software engineer",
  location: "New York City",
  email: "rawat.raghav3w@gmail.com",
  phone: "+1 347 875 2856",
  phoneHref: "tel:+13478752856",
  resume: `${baseUrl}/Raghav_Rawat_Resume.pdf`,
  linkedin: "https://www.linkedin.com/in/raghav-rawat/",
  github: "https://github.com/rawatraghav",
  scholar: "https://scholar.google.com/citations?user=nWw3nDUAAAAJ&hl=en",
  photo: `${baseUrl}/images/portrait.jpg`,
  kicker: "New York City · LLM systems",
  summary:
    "I build and run LLM systems in production.",
  focus:
    "Phishing detection at AegisAI: model serving, labeling tools, and the platform behind them.",
};

export const navLinks = [
  { title: "About", href: "#about" },
  { title: "Experience", href: "#experience" },
  { title: "Projects", href: "#projects" },
  { title: "Skills", href: "#skills" },
  { title: "Contact", href: "#contact" },
];

export const stats = [
  {
    value: "4–5M",
    label: "Emails scored every weekday",
    detail: "LLM serving at AegisAI",
  },
  {
    value: "80%",
    label: "Lower inference cost",
    detail: "Self-hosted LLMs at MARV Capital",
  },
  {
    value: "$4M+",
    label: "Claims savings found",
    detail: "PySpark pipelines at ZS",
  },
];

export const experiences: {
  title: string;
  company: string;
  logo?: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
}[] = [
  {
    title: "AI Engineer, Founding Team",
    company: "AegisAI Security",
    period: "Sept 2025 to Present",
    location: "New York City",
    description:
      "LLM serving and phishing detection, from the model to the platform.",
    highlights: [
      "Fixed a LoRA model that confused spam with promotional mail by fully fine-tuning BERT, tracked in Weights & Biases and LangSmith",
      "Built Lookout, a labeling tool in TypeScript, React, and Firestore. 8 analysts use it to create evaluation and retraining data",
      "Deployed the LoRA-tuned LLM on vLLM with tensor parallelism and continuous batching. It scores 4–5M emails each weekday at 0.4s median latency and contributed to about a 10% increase in ARR",
      "Built a Pinecone retrieval layer that compares senders with known-legitimate ones, which cut false positives",
      "Ran a multi-tenant platform for about 60 tenants on GCP, with Terraform, REST and gRPC APIs, Sentry, and ClickHouse cost tracking, and resolved production incidents",
    ],
  },
  {
    title: "Machine Learning Intern, LLM Infrastructure",
    company: "MARV Capital",
    logo: `${baseUrl}/images/marv.jpeg`,
    period: "Jan 2025 to Sept 2025",
    location: "New York City",
    description:
      "LLM infrastructure, cost tracking, and model evaluation.",
    highlights: [
      "Built an evaluation harness that benchmarks open-weight models on QA, summarization, and code generation",
      "Cut inference cost by 80% by self-hosting open-weight LLMs on AWS, and raised throughput 40% with caching and context-window optimization",
      "Built LLM infrastructure in Python and FastAPI with dynamic routing and cost tracking for every token",
    ],
  },
  {
    title: "Data Scientist",
    company: "ZS Associates",
    logo: `${baseUrl}/images/zs.png`,
    period: "Feb 2022 to Aug 2023",
    location: "Bangalore",
    description:
      "Claims pipelines and production models for Fortune 50 pharma clients.",
    highlights: [
      "Put TensorFlow models into production in Dataiku and automated retraining with Airflow and Hadoop for six client portfolios",
      "Built PySpark pipelines over 5M+ medical claims that found $4M+ in savings, and ran R simulations that raised marketing ROI by 15%",
    ],
  },
];

export type ProjectLink = {
  href: string;
  label: string;
};

export const projects: {
  title: string;
  description: string;
  technologies: string[];
  links: ProjectLink[];
}[] = [
  {
    title: "LLM Training & Inference Optimization",
    description:
      "Trained NanoGPT in PyTorch on an HPC cluster. Multi-GPU parallelism cut training time by 57%. Compression and quantization cut inference latency and cost by 35%.",
    technologies: ["PyTorch", "CUDA", "Quantization"],
    links: [],
  },
  {
    title: "WIRIN",
    description:
      "Real-time siren detection from audio at the Indian Institute of Science. Detection improved by 70%. FastGRNN compression cut model size by 60% and compute by 92%.",
    technologies: ["TensorFlow", "Librosa", "FastGRNN"],
    links: [
      {
        href: "https://github.com/rawatraghav/AcousticDL-EmergencySounds",
        label: "Code",
      },
    ],
  },
  {
    title: "3D Brain MRI Segmentation",
    description:
      "Transfer learning on a 3D U-Net sped up segmentation by 45%. TensorFlow Profiler found the GPU bottlenecks.",
    technologies: ["TensorFlow", "3D U-Net", "Transfer Learning"],
    links: [
      {
        href: "https://github.com/utkarsh231/Transfer-Learning-Approach-to-optimize-3D-Brain-MRI-Segmentation",
        label: "Code",
      },
    ],
  },
];

export const publications: ProjectLink[] = [
  {
    label: "FastGRNN",
    href: "https://ieeexplore.ieee.org/abstract/document/9633681",
  },
  {
    label: "Distress Recognition",
    href: "https://ieeexplore.ieee.org/document/9410753",
  },
  {
    label: "DOHlyzer",
    href: "https://ieeexplore.ieee.org/abstract/document/9587555",
  },
  {
    label: "Quantum ML for HQC",
    href: "https://ieeexplore.ieee.org/document/9410753",
  },
];
