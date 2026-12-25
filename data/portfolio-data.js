/**
 * =========================================================================
 * PARTH SAXENA — ORBITAL PORTFOLIO DATA CONFIGURATION
 * =========================================================================
 * Verified against project repositories and live endpoints.
 * Preserve project order: FraudLens, MoodWave, NutriTrack-PRO, MovieRec,
 * Heart Disease Predictor, TrackDown.
 * =========================================================================
 */

const PORTFOLIO_DATA = {
  personal: {
    monogram: "PS.",
    name: "Parth Saxena",
    role: "AI / ML ENGINEER",
    heroSentence: "I build AI systems that solve everyday problems.",
    motto: "Making things that make machines think.",
    ctaLabel: "View projects",
    email: "parth_saxena44@yahoo.com",
    location: "Kanpur, UP, India",
    siteUrl: "https://parthsaxena.me/",
    socials: [
      { name: "GitHub", url: "https://github.com/Kris-Zar", label: "Code & repositories" },
      { name: "LinkedIn", url: "https://linkedin.com/in/parth-saxena-dev", label: "Professional profile" },
      { name: "Hugging Face", url: "https://huggingface.co/Parth-Saxena", label: "ML spaces & models" }
    ]
  },

  projects: [
    {
      id: "fraudlens",
      slug: "fraudlens",
      title: "FraudLens",
      subtitle: "Credit-Card Risk Scoring",
      summary: "Flag unusual card transactions and show which risk signals contributed.",
      tools: ["Python", "Random Forest", "Rule-based scoring"],
      role: "Solo author — ML pipeline, hybrid scoring engine, and Streamlit interface.",
      status: "Source verified · Streamlit app",
      dataset: "284,807 transactions (492 fraudulent · 99.83% non-fraud baseline)",
      problem:
        "Standard accuracy misleads on severely imbalanced card transaction datasets (0.17% fraud), while opaque probability scores give reviewers no actionable explanation for why a payment was flagged.",
      approach:
        "Paired a 30-feature scikit-learn Random Forest classifier with a 9-rule heuristic engine (amount thresholds, distance anomalies, utilization, address/country mismatches, and merchant category) blended at 0.70 model + 0.30 rule score, outputting explicit triggered risk signals.",
      evidence: [
        "Trained on the 284,807-transaction credit card fraud dataset with 30 features (Time, V1–V28, Amount).",
        "Standalone offline Random Forest evaluation recorded 99.95% accuracy, 97.37% precision, 75.51% recall, 0.851 F1, and 0.948 ROC AUC.",
        "9-rule hybrid layer interpolates synthetic feature profiles and lists each rule that fired so every alert remains inspectable."
      ],
      userAction:
        "Load a routine or unusual transaction example, adjust attributes like country match or amount, and run risk analysis to inspect the score and triggered rules.",
      stack: ["Python", "Scikit-learn", "Random Forest", "Streamlit", "Pandas", "NumPy", "Plotly"],
      githubUrl: "https://github.com/Kris-Zar/FraudLens",
      demoUrl: null,
      demoNote: "Repository includes the full Streamlit app (streamlit_app.py) and unit tests; hosted Space is currently unavailable."
    },
    {
      id: "moodwave",
      slug: "moodwave",
      title: "MoodWave",
      subtitle: "Voice & Transcript Emotion Detection",
      summary: "Explore how voice acoustics and spoken transcripts shape an emotion prediction.",
      tools: ["TensorFlow", "Librosa", "FastAPI"],
      role: "Frontend design, browser audio capture integration & repository maintenance (ML & backend by Atharva Shukla).",
      status: "Live on Hugging Face",
      dataset: "6 emotion classes — Angry, Disgust, Fear, Happy, Neutral, Sad",
      problem:
        "Single-modality audio classifiers can misread low-confidence speech when vocal tone and spoken phrasing diverge or when background noise softens acoustic cues.",
      approach:
        "Built a browser-to-FastAPI inference workflow combining a 2D CNN trained on 96 Mel spectrogram bands and 40 MFCCs (22,050 Hz, 3-second clips) with a transcript keyword override when CNN confidence is at or below 0.35.",
      evidence: [
        "Live Dockerized Space running FastAPI, TensorFlow CPU, and Librosa feature extraction.",
        "Resolves acoustic-versus-transcript contradictions under low confidence and maps predictions to curated mood playlists and mindfulness prompts."
      ],
      userAction:
        "Start analysis, allow microphone access, speak for a few seconds, and inspect the predicted emotion state, guidance, and audio suggestions.",
      stack: ["TensorFlow", "CNN", "Librosa", "FastAPI", "Docker", "Web Speech API", "Vanilla JS"],
      githubUrl: "https://github.com/Kris-Zar/Emotion-Detection-System-",
      demoUrl: "https://huggingface.co/spaces/Atharv-Parth/Emotion-Detection-System",
      demoNote: null
    },
    {
      id: "nutritrack-pro",
      slug: "nutritrack",
      title: "NutriTrack-PRO",
      subtitle: "Meal Photography & Macro Logging",
      summary: "Photograph a meal, review the nutrition estimate, and log it to daily targets.",
      tools: ["React", "FastAPI", "Gemini Vision"],
      role: "Full-stack development & Gemini Vision prompt integration (Created by Gyanendra · Developed by Parth).",
      status: "Live on Render",
      dataset: "Vision-to-JSON nutrition analysis + MongoDB meal logs",
      problem:
        "Manual ingredient search and gram-by-gram entry make daily calorie and macronutrient tracking tedious enough that most people abandon it.",
      approach:
        "Connected a React dashboard to an asynchronous FastAPI and MongoDB backend using Google Gemini Vision (gemini-3.8-flash with structured schema prompts and demo-mode fallback) to estimate meal macros from a single photo.",
      evidence: [
        "Live React frontend and Render-hosted FastAPI service responding on daily stats and meal logging endpoints.",
        "Supports both photo-based estimation and quick manual macro logging across Breakfast, Lunch, Dinner, and Snacks."
      ],
      userAction:
        "Open Log Meals, upload a meal photo in Image Analysis or log macros manually, and watch remaining daily calories and macro bars update on the dashboard.",
      stack: ["React", "Tailwind CSS", "FastAPI", "MongoDB", "Google GenAI", "Axios", "Zod"],
      githubUrl: "https://github.com/Kris-Zar/NutriTrack-PRO",
      demoUrl: "https://nutritrack-frontend-behf.onrender.com",
      demoNote: null
    },
    {
      id: "movierec",
      slug: "movierec",
      title: "MovieRec",
      subtitle: "Collaborative Filtering & TMDB Recommender",
      summary: "Find films related to titles you already like using collaborative filtering and TMDB.",
      tools: ["Python", "Streamlit", "TMDB API"],
      role: "Solo author — collaborative filtering pipeline and Streamlit interface.",
      status: "Live on Streamlit",
      dataset: "MovieLens 100K similarity matrix + live TMDB v3 catalog",
      problem:
        "Genre filters alone miss shared audience taste, while pure offline rating matrices lack current posters, trailers, and multi-title blending.",
      approach:
        "Combined precomputed MovieLens 100K item-based collaborative filtering matrices with a live TMDB API v3 recommendation engine that aggregates multi-film taste profiles and filters by genre, release year, and rating.",
      evidence: [
        "Live Streamlit deployment featuring both a Machine Learning Lab (item similarity matrix) and a Global TMDB recommender.",
        "Scores multi-movie candidate lists using rank position and TMDB rating weighting."
      ],
      userAction:
        "Open Get Recommendations, choose Machine Learning Lab with a seed film such as Toy Story (1995), or blend multiple favorites via TMDB.",
      stack: ["Python", "Streamlit", "Pandas", "NumPy", "Joblib", "Collaborative Filtering", "TMDB API"],
      githubUrl: "https://github.com/Kris-Zar/Movie-Recommendation-App",
      demoUrl: "https://movie-recommendation-app-5j2pzqbjz6wsfpwnjcsuul.streamlit.app/",
      demoNote: null
    },
    {
      id: "heart-disease-predictor",
      slug: "heart",
      title: "Heart Disease Predictor",
      subtitle: "Educational 10-Year CHD Prototype",
      summary: "Explore a machine-learning estimate of 10-year coronary risk in an educational prototype.",
      tools: ["Python", "Scikit-learn", "Logistic Regression"],
      role: "Solo author — data cleaning, feature selection, and notebook evaluation.",
      status: "Source only · Educational prototype",
      dataset: "Framingham Heart Study · 6 clinical features · 70/30 split",
      problem:
        "Understanding how clinical variables such as blood pressure, cholesterol, age, and glucose contribute to 10-year coronary heart disease classification requires transparent, inspectable linear baselines—not black-box claims.",
      approach:
        "Built a reproducible Jupyter Notebook pipeline using Logistic Regression on six Framingham features (sex, age, cigarettes per day, total cholesterol, systolic blood pressure, and glucose) with mean imputation and a 70/30 train-test split.",
      evidence: [
        "Saved notebook evaluation records 85.69% test accuracy (vs. 85.22% always-negative baseline across 1,272 test rows) and 6% positive-class recall—demonstrating why class imbalance matters in medical data.",
        "Published strictly as an educational ML prototype; not intended for clinical diagnosis or medical advice."
      ],
      userAction:
        "Inspect Heart Disease Prediction.ipynb in the repository and run the cells locally against Heart_Disease.csv to reproduce training and evaluation.",
      stack: ["Python", "Jupyter Notebook", "Scikit-learn", "Logistic Regression", "Pandas", "NumPy", "Seaborn"],
      githubUrl: "https://github.com/Kris-Zar/Heart-Disease-Prediction",
      demoUrl: null,
      demoNote: "Source repository only; not deployed as a live medical or diagnostic app."
    },
    {
      id: "trackdown",
      slug: "trackdown",
      title: "TrackDown",
      subtitle: "Focus Timer & Study Streak Tracker",
      summary: "Plan focused study sessions and keep a distraction-free record of your progress.",
      tools: ["JavaScript", "HTML5 Canvas", "CSS"],
      role: "Solo author — interface design, Canvas progress meter, and local persistence.",
      status: "Live on GitHub Pages",
      dataset: "Zero-dependency client-side state via localStorage",
      problem:
        "Study timers often bury a simple focus session behind logins, subscriptions, and distracting notification feeds.",
      approach:
        "Engineered a dependency-free browser Pomodoro and manual session logger using HTML5 Canvas for a live progress meter, Web Audio for session chimes, and localStorage for daily goals and streaks.",
      evidence: [
        "Deployed statically on GitHub Pages with instant load times and zero external runtime dependencies.",
        "Tracks Today, Week, and Month study minutes alongside customizable work and break intervals."
      ],
      userAction:
        "Enter a study subject, start the 25-minute timer, or log a manual session to watch the Canvas progress meter and streak update.",
      stack: ["Vanilla JavaScript", "HTML5 Canvas", "CSS3", "localStorage", "Web Audio API", "GitHub Pages"],
      githubUrl: "https://github.com/Kris-Zar/TrackDown",
      demoUrl: "https://kris-zar.github.io/TrackDown/",
      demoNote: null
    }
  ],

  about: {
    kicker: "ABOUT",
    headline: "Based in Kanpur.",
    opener: "I’m an AI/ML engineering student based in Kanpur. I like following a problem from the first messy dataset to the interface someone actually uses.",
    story: "From training imbalanced fraud classifiers and acoustic CNNs to wiring FastAPI backends and clean frontends, I focus on systems that hold up outside a notebook. If it doesn't ship, it doesn't count.",
    philosophyTitle: "Intelligence should feel invisible",
    philosophyBody: "A model that needs a manual isn't smart—it's just complicated. The real work is building something capable enough to handle messy inputs and clear enough that a person can trust it right away.",
    kanpurNote: "Kanpur's no-nonsense, industrial rhythm keeps my work direct: clear thinking, real constraints, zero unnecessary weight.",
    education: [
      {
        degree: "B.Tech — Computer Science (AI & ML)",
        institution: "Axis Institute of Technology, AKTU",
        period: "2023–2027",
        score: "CGPA: 7.1 / 10"
      },
      {
        degree: "Class XII — CBSE",
        institution: "Jai Narayan Vidya Mandir, Kanpur",
        period: "2023",
        score: "72%"
      },
      {
        degree: "Class X — ICSE",
        institution: "Sun Shine Public School, Kanpur",
        period: "2021",
        score: "81%"
      }
    ],
    certifications: [
      {
        title: "Complete ML & Data Science — RNNs, LSTMs, Transformers, GANs, RL",
        issuer: "GFG × NationSkillup",
        badge: "ML Program"
      },
      {
        title: "ML Essentials for Decision Makers + Art of the Possible",
        issuer: "AWS (×2)",
        badge: "Cloud AI"
      },
      {
        title: "Intro to Generative AI · LLMs · Responsible AI",
        issuer: "Google Cloud (×3)",
        badge: "GenAI"
      },
      {
        title: "Gold Badge — Python & SQL",
        issuer: "HackerRank",
        badge: "Gold Badge"
      }
    ]
  },

  skills: {
    kicker: "SKILLS",
    headline: "Tools that ship systems.",
    summary: "Every tool in my stack earns its place by taking a model from raw data to a working interface.",
    groups: [
      {
        title: "Tabular ML & Risk Modeling",
        outcome: "Handled extreme class imbalance, hybrid rule scoring, and linear clinical baselines.",
        tools: ["Python", "Scikit-learn", "Random Forest", "Logistic Regression", "Pandas", "NumPy"],
        projects: [
          { id: "fraudlens", title: "FraudLens" },
          { id: "heart-disease-predictor", title: "Heart Disease Predictor" }
        ]
      },
      {
        title: "Audio, Vision & Recommendations",
        outcome: "Turned spectrograms, meal photographs, and rating matrices into real-time predictions.",
        tools: ["TensorFlow", "Librosa", "Gemini Vision API", "Collaborative Filtering", "TMDB API"],
        projects: [
          { id: "moodwave", title: "MoodWave" },
          { id: "nutritrack-pro", title: "NutriTrack-PRO" },
          { id: "movierec", title: "MovieRec" }
        ]
      },
      {
        title: "APIs, Frontends & Deployment",
        outcome: "Shipped asynchronous backends, responsive interfaces, and zero-dependency browser tools.",
        tools: ["FastAPI", "React", "Streamlit", "MongoDB", "Docker", "HTML5 Canvas", "Vanilla JS"],
        projects: [
          { id: "nutritrack-pro", title: "NutriTrack-PRO" },
          { id: "moodwave", title: "MoodWave" },
          { id: "trackdown", title: "TrackDown" }
        ]
      }
    ],
    fullArsenal: {
      "ML & AI": ["Scikit-learn", "TensorFlow", "Keras", "CNNs", "RNN / LSTM", "Transformers", "Random Forest", "Logistic Regression", "Collaborative Filtering", "Cosine Similarity", "SciPy"],
      "Data & Signal": ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Librosa", "Mel Spectrograms", "MFCCs", "Feature Engineering"],
      "Generative AI": ["Google Gemini Vision API", "Prompt Engineering", "Hugging Face Spaces", "NLP"],
      "Backend & Data": ["FastAPI", "Uvicorn", "MongoDB", "MySQL", "REST APIs", "TMDB API"],
      "Frontend": ["React", "Streamlit", "HTML5 Canvas", "CSS3", "Tailwind CSS", "Vanilla JavaScript"],
      "Languages & Tools": ["Python", "JavaScript", "Java", "C", "C++", "SQL", "Docker", "Git", "GitHub", "Jupyter Notebook"]
    }
  },

  contact: {
    kicker: "CONTACT",
    headline: "Let’s build something real.",
    body: "Open to AI/ML engineering internships, full-time roles, and practical collaborations—remote or on-site across India.",
    email: "parth_saxena44@yahoo.com"
  }
};

if (typeof window !== "undefined") {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = PORTFOLIO_DATA;
}
