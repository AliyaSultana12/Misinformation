# Satyarathi - AI-Powered Misinformation Detection Platform

**सत्यरथी** (Satyarathi) is an advanced AI-powered platform designed to combat misinformation across multiple modalities - text, images, and audio. Built with cutting-edge technology and educational principles, Satyarathi not only detects misinformation but also teaches users how to identify it themselves.

## 🌟 Key Features

### Multi-Modal Detection
- **Text Analysis**: Detect misleading claims, emotional manipulation, and factual inaccuracies
- **Image Forensics**: Reverse image search, metadata analysis, and manipulation detection
- **Audio Verification**: Speech-to-text analysis, deepfake detection, and voice authentication

### Educational Platform
- **Micro-Lessons**: Interactive 30-90 second lessons on media literacy
- **Real-Time Learning**: Context-aware tips based on detected misinformation patterns
- **Gamified Quizzes**: Quick assessments to reinforce learning

### Multi-Language Support
- **Native Language Models**: Hindi, Bengali, Tamil, Marathi, Telugu, Kannada, Malayalam
- **Localized Content**: Region-specific examples and cultural context
- **Translation Support**: Seamless language switching

### User-Friendly Interfaces
- **Browser Extension**: Real-time fact-checking while browsing social media
- **Mobile App**: Scan screenshots, paste text, upload audio
- **WhatsApp Bot**: Forward messages for instant verification
- **Web Dashboard**: Comprehensive analysis for journalists and NGOs

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- Modern web browser
- Internet connection for API calls

### Installation
```bash
# Clone the repository
git clone https://github.com/satyarathi/website.git
cd satyarathi-website

# Install dependencies
npm install

# Start development server
npm run dev
```

### Usage
1. Open your browser to `http://localhost:3000`
2. Choose your input type (text, image, or audio)
3. Submit content for analysis
4. Review the risk assessment and evidence
5. Complete micro-lessons to improve your media literacy skills

## 🏗️ Architecture Overview

### Frontend
- **HTML5**: Semantic structure with accessibility features
- **CSS3**: Modern responsive design with Tailwind CSS
- **JavaScript**: Interactive functionality and API integration
- **React**: Component-based architecture for complex interactions

### AI Pipeline
```
Input → Fast Check (≤2s) → Deep Analysis → Educational Response
  ↓         ↓                ↓              ↓
Text     Claims DB      RAG Analysis    Micro-Lessons
Image    Metadata       Forensics       Pattern Recognition
Audio    Speech-to-Text Deepfake Det.   Voice Analysis
```

### Key Components
1. **Ingest Layer**: Multi-modal content processing
2. **Analysis Engine**: Fast and deep verification pipelines
3. **Knowledge Base**: Verified claims and reliable sources
4. **Education System**: Adaptive learning and assessment
5. **User Interface**: Intuitive multi-platform experience

## 🎯 User Journeys

### Browser Extension User
1. Sees suspicious post on social media
2. Clicks Satyarathi extension icon
3. Gets instant risk score and evidence
4. Receives 1-minute explanation and micro-lesson
5. Shares corrected information with friends

### WhatsApp User
1. Receives forwarded message
2. Forwards to Satyarathi bot number
3. Gets verdict with local language explainer
4. Takes quick quiz to test understanding
5. Shares fact-check with original sender

### Mobile App User
1. Screenshots suspicious content
2. Opens Satyarathi app and scans image
3. Receives multi-modal analysis
4. Views provenance timeline
5. Uses suggested counter-message template

### Journalist/NGO User
1. Accesses advanced dashboard
2. Batch analyzes multiple claims
3. Views trend maps of viral misinformation
4. Exports evidence packs for articles
5. Collaborates with fact-checking network

## 🧠 Educational Framework

### Micro-Lessons Topics
- **Reverse Image Search**: Find original sources and context
- **Study Verification**: Identify misquoted research
- **Emotional Manipulation**: Recognize fear appeals and urgency tactics
- **Source Evaluation**: Assess credibility and bias
- **Logical Fallacies**: Spot common reasoning errors
- **Deepfake Detection**: Identify AI-generated content

### Learning Methodology
- **Contextual Learning**: Lessons triggered by specific misinformation patterns
- **Progressive Difficulty**: Beginner to advanced skill building
- **Immediate Application**: Practice with real-world examples
- **Spaced Repetition**: Reinforcement through varied scenarios
- **Social Learning**: Community-driven verification

## 🔧 Technical Implementation

### Fast Check Pipeline (≤2s)
```javascript
// Lightweight claim extraction
const extractClaim = (text) => {
  // Named entity recognition
  // Date and event extraction
  // Claim predicate identification
};

// Quick similarity lookup
const quickCheck = async (claim) => {
  // Vector similarity search
  // Heuristic pattern matching
  // Domain reliability check
};
```

### Deep Analysis Pipeline
```javascript
// RAG-based verification
const deepAnalysis = async (content) => {
  // Retrieve relevant sources
  // Generate evidence summary
  // Assess confidence levels
  // Create educational content
};
```

### Multi-Modal Processing
```javascript
// Image analysis
const analyzeImage = async (imageFile) => {
  // Reverse image search
  // EXIF metadata extraction
  // Manipulation detection
  // Visual similarity matching
};

// Audio processing
const analyzeAudio = async (audioFile) => {
  // Speech-to-text conversion
  // Voice authentication
  // Deepfake detection
  // Audio forensics
};
```

## 📊 Evaluation Metrics

### Operational Metrics
- **Latency**: Fast-check <2s, Deep-check <30s
- **Accuracy**: >90% on verified claims dataset
- **Coverage**: Claims matched to reliable fact-checks
- **User Satisfaction**: Thumbs up/down feedback

### Educational Metrics
- **Completion Rate**: Micro-lesson engagement
- **Learning Progress**: Quiz score improvement
- **Retention**: Knowledge persistence over time
- **Application**: User-generated fact-checks

### Safety Metrics
- **False Positive Rate**: <5% for high-confidence verdicts
- **Appeal Success**: Human review accuracy
- **Bias Detection**: Fairness across demographics
- **Transparency**: Explainable AI decisions

## 🌐 Deployment

### Development Environment
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm run deploy
```

### Browser Extension
```bash
# Chrome Extension
cd extensions/chrome
npm run build
# Load unpacked extension in Chrome developer mode
```

### Mobile App
```bash
# React Native build
cd mobile
npx react-native run-android
npx react-native run-ios
```

## 🤝 Contributing

We welcome contributions from developers, researchers, educators, and fact-checkers!

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests and documentation
5. Submit a pull request

### Areas for Contribution
- **AI Models**: Improve detection algorithms
- **Languages**: Add support for new languages
- **Education**: Create new micro-lessons
- **UI/UX**: Enhance user experience
- **Testing**: Add comprehensive test coverage

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Fact-Checking Partners**: AltNews, BOOMlive, India Today Fact Check
- **Research Community**: FEVER, LIAR, ClaimBuster datasets
- **Open Source**: React, Tailwind CSS, and other amazing libraries
- **Advisory Board**: Media literacy experts and journalists

## 📞 Contact

- **Website**: https://satyarathi.ai
- **Email**: contact@satyarathi.ai
- **Twitter**: @SatyarathiAI
- **LinkedIn**: Satyarathi

---

**Built with ❤️ for truth and transparency**

*Satyarathi is committed to creating a more informed world through AI-powered fact-checking and media literacy education.*
