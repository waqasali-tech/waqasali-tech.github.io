export const GH = 'https://github.com/waqasali-tech';
export const links = {
  email: 'waqasvanikay2030@gmail.com',
  linkedin: 'https://www.linkedin.com/in/waqasali-tech/',
  github: GH,
  site: 'https://waqasportfolio-three.vercel.app/',
};

// github: null  ->  the page shows "repository link coming soon". Send me the real URL and I'll fill it in.
export const projects = [
  { slug: 'yolov8-object-detection', title: 'Object Detection with YOLOv8', kind: 'Academic / Personal',
    summary: 'A real-time object detection system that identifies and tracks multiple object classes.',
    stack: ['Python', 'YOLOv8'], github: `${GH}/Object-Detection-using-Yolo-v8-in-Python`,
    points: ['Built on the YOLOv8 architecture for real-time detection and tracking of multiple classes.', 'Optimised with custom dataset augmentation and hyperparameter tuning.', 'Tuned for high-speed inference.'] },
  { slug: 'svm-object-detection', title: 'Object Detection with SVM', kind: 'University coursework',
    summary: 'A classical computer vision pipeline using HOG features and a Support Vector Machine.',
    stack: ['Python', 'OpenCV', 'Scikit-learn'], github: `${GH}/Object-Detection-using-SVM-Support-Vector-Machine-in-Python`,
    points: ['HOG feature extraction feeding an SVM classifier for object recognition.', 'Preprocessed image data and used cross-validation to reduce overfitting.', 'Robust classification results without deep learning.'] },
  { slug: 'flutter-mini-player', title: 'Flutter Mini Player', kind: 'University coursework',
    summary: 'A cross-platform music app that streams from external APIs.',
    stack: ['Flutter', 'Dart', 'REST APIs'], github: `${GH}/flutter-mini-player-music-app-api-based`,
    points: ['Real-time music streaming and metadata retrieval through external APIs.', 'Responsive mini-player UI with smooth state management.', 'Audio playback controls built for Android and iOS from one codebase.'] },
  { slug: 'diabetes-prediction', title: 'Diabetes Prediction System', kind: 'University coursework',
    summary: 'A machine learning comparison to find the most reliable predictor of diabetes risk.',
    stack: ['Python', 'Scikit-learn', 'Pandas'], github: `${GH}/Diabetes-Detection-ML-Comparison`,
    points: ['Compared KNN, K-Means, Logistic Regression, SVM, Decision Tree and Random Forest.', 'Evaluated accuracy, precision, recall and F1-score for every model.', 'Chose Random Forest and SVM for handling non-linear patterns and missing values.', 'Feature scaling and outlier detection kept the input data clean.'] },
  { slug: 'smart-helmet-detection', title: 'Smart Helmet Detection', kind: 'Academic / Personal',
    summary: 'A dual-model safety pipeline: YOLOv8 finds helmets, CNN classifiers decide helmet or no helmet.',
    stack: ['YOLOv8', 'TensorFlow', 'Keras', 'OpenCV', 'Roboflow', 'Scikit-learn'], github: null,
    points: ['YOLOv8 for real-time helmet detection plus ResNet50, EfficientNetB0 and MobileNetV2 classifiers.', 'Two datasets: Roboflow (YOLOv8 format) and Kaggle (Pascal-VOC XML), with crop extraction and class-balanced splits.', 'Compared accuracy, precision, recall, F1 and ROC-AUC with bar charts, radar charts and confusion matrices.'] },
  { slug: 'docker-n8n-local-ai', title: 'Containerized Automation & Local AI', kind: 'Academic / Personal',
    summary: 'n8n workflow automation and a self-hosted AI workspace, all running in Docker.',
    stack: ['Docker', 'Docker Compose', 'n8n'], github: null,
    points: ['Containerized n8n and built beginner automations connecting triggers, apps and APIs.', 'Self-hosted the Odysseus AI workspace against a local model backend for private, offline use.', 'Hands-on with container lifecycle, port mapping, volumes and multi-container Compose setups.'] },
  { slug: 'gcp-serverless', title: 'Google Cloud Serverless App', kind: 'Academic / Personal',
    summary: 'A serverless application on Google Cloud with event-driven execution and no servers to manage.',
    stack: ['Google Cloud', 'Serverless'], github: `${GH}/gcp-serverless-document-pipeline`,
    points: ['Backend logic runs without provisioning or managing dedicated servers.', 'Event-driven execution and scalable deployment pipelines reduce infrastructure overhead.', 'Practical experience with cloud configuration and cost-efficient on-demand scaling.'] },
];

export const experience = [
  { role: 'Machine Learning Intern', org: 'Arch Technologies', mono: 'ML', summary: 'Eight-week remote program: cleaned a 79,000-record spam dataset, improved model performance and documented the architecture.', meta: 'Remote · 8-week program',
    points: ['Intensive machine learning internship and training focused on hands-on model development.', 'Cleaned and preprocessed a spam email detection dataset of 79,000 records, improving model performance.', 'Collaborated remotely on ML solutions across the full development lifecycle.', 'Documented the model architecture and findings in a technical report for the engineering team.'] },
  { role: 'Virtual Assistant', org: 'Sharp Skills', mono: 'VA', summary: 'Managed executive email and calendars, ran research and data entry, and handled customer queries.', meta: 'Hybrid',
    points: ['Managed executive email, calendars and meeting scheduling.', 'Data entry, internet research and reports to support decisions.', 'Handled customer queries with prompt, professional support.'] },
];

export const skills = [
  ['Languages & frameworks', ['Python', 'C++', 'Flutter', 'TensorFlow', 'PyTorch', 'OpenCV', 'Scikit-learn', 'Pandas', 'NumPy']],
  ['Tools & platforms', ['Git', 'GitHub', 'Docker', 'VS Code', 'Google Colab', 'Figma', 'Hugging Face API', 'REST APIs', 'Google Analytics']],
  ['Soft skills', ['Problem-solving', 'Team collaboration', 'Written & verbal communication', 'Time management']],
];

// link = where the tile sends visitors. These are the course pages; swap in your own credential URL any time.
export const certs = [
  { name: 'AI for Beginners', issuer: 'HP LIFE (HP Foundation)', slug: 'hp', link: 'https://www.life-global.org/' },
  { name: 'Google AI Essentials', issuer: 'Google, via Coursera', slug: 'google', link: 'https://www.coursera.org/learn/google-ai-essentials' },
  { name: 'Gen AI: Beyond the Chatbot', issuer: 'Google Cloud, via Coursera', slug: 'googlecloud', link: 'https://www.coursera.org/learn/gen-ai-beyond-the-chatbot' },
  { name: 'Generative AI Application Developer', issuer: 'UETIANS Lahore Endowment Foundation, with NCEAC-HEC', slug: null, link: null },
];

// [label, simple-icons slug, optional hex colour]  (icons load from cdn.simpleicons.org)
export const stack = [
  ['Python', 'python'], ['PyTorch', 'pytorch'], ['TensorFlow', 'tensorflow'], ['OpenCV', 'opencv'],
  ['Scikit-learn', 'scikitlearn'], ['Pandas', 'pandas', 'ffffff'], ['NumPy', 'numpy'],
  ['Hugging Face', 'huggingface'], ['C++', 'cplusplus'], ['Flutter', 'flutter'], ['Dart', 'dart'], ['Docker', 'docker'], ['n8n', 'n8n'],
  ['Git', 'git'], ['GitHub', 'github', 'ffffff'], ['VS Code', 'visualstudiocode'], ['Colab', 'googlecolab'], ['Figma', 'figma'],
  ['Google Cloud', 'googlecloud'], ['Analytics', 'googleanalytics'], ['Office 365', 'microsoftoffice'], ['REST APIs', null],
];
