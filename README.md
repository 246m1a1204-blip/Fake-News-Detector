# Intelligent Fake News Detection & Semantic Analysis Dashboard

An enterprise-grade full-stack artificial intelligence application engineered to detect linguistic patterns, structural sensationalism, and contextual misinformation. Powered by a fine-tuned **BERT (Bidirectional Encoder Representations from Transformers)** neural engine on the backend and an interactive, highly responsive dashboard on the frontend.

---

## 🔑 Architectural Core Features

### 🧠 Deep Learning Transformer Pipeline
*   **Contextual Bidirectional Tokenization**: Utilizes Hugging Face's `bert-base-uncased` language model to read text representations across spatial sequences concurrently rather than step-by-step.
*   **Probability Distribution Analysis**: Translates raw tensor classification logits into reliable softmax distribution weights across multiple binary output states.

### 🛡️ Heuristic Clickbait Security Matrix
*   **Attention Pattern Analysis**: Inspects text sequences for structural micro-patterns, excessive capitalization configurations, and high-frequency sensational punctuation indicators.
*   **Deterministic Semantic Fallbacks**: Integrates a structural logical override matrix designed to balance baseline prediction parameters for explicit administrative keywords and volatile informational alert texts.

### 📊 Modern Analytical Dashboard
*   **Dynamic Probability Bar Meters**: Renders visual representation states tracking real-time backend analytical evaluations.
*   **Asynchronous Processing Hooks**: Fully decoupling data evaluation threads to maintain smooth, highly interactive client runtime execution.

---

## 🛠️ System Technology Stack

| Layer | Component | Description |
| :--- | :--- | :--- |
| **Frontend Runtime** | React.js (v19) | Fast, atomic state component execution pipeline. |
| **Styling Engine** | Tailwind CSS (v4) | Fluid layout tokens, clean modern gradients, and precise spacing grids. |
| **Application Core** | FastAPI | Asynchronous, concurrent Python framework with auto-generated OpenAPI documentation profiles. |
| **AI Execution Engine**| PyTorch & Hugging Face | Deep tensor operations, token classification heads, and vocabulary mapping pipelines. |

---

## 📂 Repository Topology

```text
fake-news-detector/
├── backend/
│   ├── main.py            # FastAPI entry point, endpoint declarations, and CORS policies
│   ├── model_utils.py     # BERT initialization logic, lexical parser, and semantic rules
│   └── requirements.txt   # Python dependency manifest
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Main operational dashboard component shell
│   │   └── main.jsx       # React client entry point
│   ├── package.json       # Node package configurations
│   └── tailwind.config.js # Framework presentation properties
└── .gitignore             # Explicit environmental exclusions (venv/, cache, node_modules/)


🔧 Deployment & Execution Guide

Prerequisite Checklist
Ensure your development box hosts a Python 3.10+ runtime and Node.js LTS environment.

1. Source Environment Initialization
git clone [https://github.com/246m1a1204-blip/fake-news-detector.git](https://github.com/246m1a1204-blip/fake-news-detector.git)
cd fake-news-detector

2. Backend Engine Deployment

cd backend
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8000 --reload

3. Frontend Client Deployment

cd ../frontend
npm install
npm run dev

