// Everything the site says lives here, so it can be kept in step with the resume.

export const profile = {
    name: "Dhanasekaren Balasubramanian",
    role: "AI/ML Engineer",
    location: "Chennai, India",
    email: "dhanasekaren2004@gmail.com",
    linkedin: "https://www.linkedin.com/in/dhanasekarenb/",
    github: "https://github.com/dhanasekarenb",
    intro:
        "I build computer vision and LLM features at Forsche Technology Solutions. A YOLO API that grades oil palm fruit and a chatbot that answers business questions from MongoDB both run in the company's software.",
};

const repo = (name: string) => `https://github.com/dhanasekarenb/${name}`;

export const results = [
    {
        value: "92.1%",
        label: "Road-sign classifier accuracy on the GTSRB test set, 12,630 images",
        href: repo("RoadSignDetectionUsingMambaTransformer"),
    },
    {
        value: "0.97",
        label: "ROC-AUC of the pneumonia X-ray model on the 624-image held-out test set",
        href: repo("pneumonia-cxr-classifier"),
    },
    {
        value: "1.54",
        label: "Validation loss of a 6-layer character GPT built from scratch",
        href: repo("Transformers"),
    },
];

export type SkillGroup = {
    name: string;
    tools: string[];
    usedIn: { text: string; href?: string }[];
};

export const skills: SkillGroup[] = [
    {
        name: "Computer vision",
        tools: ["Ultralytics YOLO", "object detection", "image classification", "tracking", "OpenCV", "dataset annotation"],
        usedIn: [
            { text: "Oil palm fruit detection, ripeness grading and counting at Forsche" },
            { text: "Road sign detection with YOLOv5 and a CNN-Transformer classifier", href: repo("RoadSignDetectionUsingMambaTransformer") },
            { text: "Pneumonia classifier on chest X-rays with DenseNet-121", href: repo("pneumonia-cxr-classifier") },
            { text: "OpenCV notebooks, from filters to video, motion and tracking", href: repo("OpenCV") },
        ],
    },
    {
        name: "LLMs and NLP",
        tools: ["RAG", "embeddings", "OCR", "prompt engineering", "LoRA and QLoRA fine-tuning", "Ollama", "Groq", "Gemini API"],
        usedIn: [
            { text: "Chatbot that turns business questions into MongoDB queries, deployed at Forsche" },
            { text: "RAG pipelines for document Q&A with OCR, chunking and vector search" },
            { text: "Fine-tuning Qwen and Llama on question-to-query data" },
            { text: "GPT with a self-written BPE tokenizer", href: repo("Transformers") },
        ],
    },
    {
        name: "Machine learning",
        tools: ["PyTorch", "scikit-learn", "XGBoost", "NumPy", "Pandas", "CNNs", "RNNs", "Transformers", "transfer learning"],
        usedIn: [
            { text: "Deep-learning library in NumPy with hand-written backprop", href: repo("AIML") },
            { text: "Transformer and GPT from scratch in PyTorch", href: repo("Transformers") },
            { text: "Notebooks on regression, SVM, trees, ensembles, PCA, t-SNE and clustering", href: repo("AIML") },
            { text: "Q-learning agent for Snake, and a DQN", href: repo("AIML") },
        ],
    },
    {
        name: "Engineering",
        tools: ["Python", "SQL", "FastAPI", "Flask", "Streamlit", "MongoDB", "PostgreSQL", "ChromaDB", "Qdrant", "Docker", "Git", "Linux"],
        usedIn: [
            { text: "FastAPI service that Forsche's software calls in production, plus a Flask demo" },
            { text: "Learning management system in React, Go and PostgreSQL" },
            { text: "Streamlit app for the X-ray model", href: repo("pneumonia-cxr-classifier") },
            { text: "ROS 2 controller for an autonomous car", href: repo("autonomous-car") },
        ],
    },
];

export const experience = [
    {
        title: "AI/ML Engineer",
        company: "Forsche Technology Solutions, Chennai",
        period: "Dec 2025 – Present",
        points: [
            "Built YOLO object detection and classification models that find oil palm fruit bunches, grade them into four ripeness classes and count them, fine-tuned from pretrained weights on a custom-annotated dataset.",
            "Shipped the models as a FastAPI service that the company's software now calls in production, and built the Flask demo used to present them.",
            "Built an LLM chatbot, deployed in the same software, that turns plain-language business questions into MongoDB queries, with the company's data rules built into query generation.",
            "Built RAG pipelines for document Q&A (OCR, chunking, embeddings, vector search) and fine-tuned small open-source LLMs (Qwen, Llama) on question-to-query datasets.",
            "Developed a full-stack learning management system (React, Go, PostgreSQL) with an AI assistant and AI lessons on Groq and Ollama; the DevOps team deployed it.",
        ],
    },
    {
        title: "Deep Learning Intern",
        company: "Tech Jose",
        period: "Mar 2025 – May 2025",
        points: [
            "Prototyped NeRF-based 3D reconstruction (COLMAP for camera poses, NVIDIA Instant-NGP for training) to generate 3D assets for websites without manual modelling.",
        ],
    },
    {
        title: "Machine Learning Intern",
        company: "Polenza",
        period: "Jul 2024 – Aug 2024",
        points: ["Implemented core machine learning algorithms from scratch in Python."],
    },
];

export const education = {
    degree: "B.E. Computer Science and Engineering",
    school: "Sri Ramanujar Engineering College (Anna University)",
    detail: "CGPA 8.44/10",
    period: "Jul 2021 – May 2025",
};

export type Project = {
    title: string;
    stack: string;
    description: string;
    metric?: { value: string; label: string };
    href: string;
};

export const projects: Project[] = [
    {
        title: "Road sign detection",
        stack: "YOLOv5 · PyTorch · PyQt6",
        description:
            "Final-year project. YOLOv5 finds signs in a live laptop or phone camera feed, a CNN-Transformer classifier names them across the 43 GTSRB classes, and a desktop app reads them aloud.",
        metric: { value: "92.1%", label: "classifier accuracy, GTSRB test set" },
        href: repo("RoadSignDetectionUsingMambaTransformer"),
    },
    {
        title: "Pneumonia detection from chest X-rays",
        stack: "PyTorch · DenseNet-121 · Streamlit",
        description:
            "DenseNet-121 fine-tuned on 5,856 chest X-rays, with a weighted loss for the 3:1 class imbalance. A Streamlit app takes an upload and lets you set the decision threshold.",
        metric: { value: "0.97", label: "ROC-AUC, 624-image test set" },
        href: repo("pneumonia-cxr-classifier"),
    },
    {
        title: "Transformer and GPT from scratch",
        stack: "PyTorch",
        description:
            "A Transformer encoder built one piece at a time, then GPT models trained on Tiny Shakespeare with character, word and self-written BPE tokenizers.",
        metric: { value: "1.54", label: "validation loss, 6-layer character GPT" },
        href: repo("Transformers"),
    },
    {
        title: "Autonomous car, AI controller",
        stack: "ROS 2 · PyTorch",
        description:
            "LiDAR scans reduced to 36 sectors, an MLP that imitates a rule-based driver (trained on 4,000 synthetic scans), and a live ROS 2 controller with an emergency stop and a watchdog. Built for NVIDIA Isaac Sim.",
        href: repo("autonomous-car"),
    },
    {
        title: "Deep learning in NumPy",
        stack: "Python · NumPy",
        description:
            "Convolution, pooling, linear layers, softmax and SGD with every backward pass written by hand, used to train an MLP on MNIST. RNN, LSTM and GRU in NumPy too.",
        href: repo("AIML"),
    },
];

export const moreWork = [
    { title: "Aptitude quiz", text: "Aptitude and TNPSC practice quiz with questions from Groq", href: repo("llm-aptitude-learner"), live: "https://llm-powered-aptitute-learner.vercel.app" },
    { title: "BYOL to JEPA", text: "Self-supervised learning experiments, from BYOL to JEPA", href: repo("JEPA-implementation") },
    { title: "FORVIZ", text: "Face detection with YuNet and face tracking, my part of a team build", href: repo("FORVIZ") },
    { title: "srt-finder", text: "Moves movie folders that have no subtitle file into a separate folder", href: repo("srt-finder") },
];
