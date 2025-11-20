# 🎭 Face Symmetry Analyzer

An AI-powered web application that analyzes facial symmetry using MediaPipe Face Mesh and provides personalized corrective exercises.

## ✨ Features

### 🎯 Core Functionality
- **Real-time Face Detection**: Uses MediaPipe Face Mesh to detect 468 facial landmarks
- **Comprehensive Symmetry Analysis**: Analyzes 6 facial regions:
  - 👁️ Eyes
  - 〰️ Eyebrows
  - 👃 Nose
  - 👄 Mouth
  - 🦴 Jaw
  - 😊 Cheeks
- **Overall Symmetry Score**: 0-100% scoring system with visual feedback
- **Regional Breakdown**: Individual scores for each facial region

### 💪 Exercise Recommendations
- **Personalized Exercises**: 10+ targeted exercises based on your analysis
- **Detailed Instructions**: Step-by-step guides for each exercise
- **Difficulty Levels**: Beginner, Intermediate, and Advanced exercises
- **Target-Specific**: Exercises tailored to your weak regions

### 📊 Progress Tracking
- **History Management**: Save and view past analyses
- **Progress Charts**: Visual representation of improvement over time
- **Data Export**: Export your analysis data as JSON
- **Trend Analysis**: Track your symmetry improvements

### 🎨 Premium UI/UX
- **Dark Mode Design**: Modern, eye-friendly dark theme
- **Glassmorphism Effects**: Frosted glass aesthetic throughout
- **Smooth Animations**: Polished transitions and interactions
- **Responsive Layout**: Works on desktop and mobile devices
- **Gradient Accents**: Vibrant purple and pink gradients

### ℹ️ Educational Content
- Information about facial symmetry
- Common causes of asymmetry
- How exercises help improve symmetry
- Medical disclaimer

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Edge, Firefox, Safari)
- Webcam/front-facing camera
- Camera permissions

### Installation & Usage

1. **Open the Application**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx serve
     ```

2. **Grant Camera Permissions**
   - When prompted, allow camera access
   - Position your face within the camera frame

3. **Analyze Your Face**
   - Click the "Analyze Symmetry" button
   - Wait for the analysis to complete (~2 seconds)
   - View your symmetry scores and recommendations

4. **Follow Exercises**
   - Review recommended exercises
   - Click on any exercise for detailed instructions
   - Practice daily for best results

5. **Track Progress**
   - Perform regular analyses (weekly recommended)
   - View your history and progress chart
   - Export data for your records

## 🛠️ Technology Stack

- **HTML5**: Semantic structure
- **CSS3**: Modern styling with custom properties
- **JavaScript (ES6+)**: Core functionality
- **MediaPipe Face Mesh**: AI-powered facial landmark detection
- **Google Fonts**: Inter & Outfit typefaces
- **LocalStorage**: Client-side data persistence

## 📱 Browser Compatibility

- ✅ Google Chrome 90+
- ✅ Microsoft Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ⚠️ Camera access required

## 🔒 Privacy & Security

- **100% Client-Side**: All processing happens in your browser
- **No Data Upload**: Your face data never leaves your device
- **Local Storage Only**: History saved locally on your computer
- **No Tracking**: No analytics or tracking scripts

## ⚕️ Medical Disclaimer

This application is for **informational and fitness purposes only**. It is not a medical diagnostic tool and should not be used as a substitute for professional medical advice, diagnosis, or treatment.

If you notice significant facial asymmetry or have concerns about your facial structure, please consult with a qualified healthcare professional.

## 📖 How It Works

### 1. Face Detection
- MediaPipe Face Mesh detects your face in real-time
- 468 3D facial landmarks are identified
- Landmarks are continuously tracked

### 2. Symmetry Calculation
- A facial midline is established using central landmarks
- Left and right sides are compared for each region
- Euclidean distances from midline are calculated
- Asymmetry is quantified and normalized to 0-100 scale

### 3. Exercise Recommendation
- Regions with scores below 85% are identified
- Exercises targeting those regions are recommended
- Difficulty and frequency are suggested based on asymmetry level

### 4. Progress Tracking
- Each analysis is saved with a timestamp
- Historical data is used to generate progress charts
- Improvements are visualized over time

## 🎯 Tips for Best Results

1. **Good Lighting**: Ensure your face is well-lit
2. **Neutral Expression**: Keep a relaxed, neutral face
3. **Front-Facing**: Look directly at the camera
4. **Still Position**: Avoid movement during analysis
5. **Regular Analysis**: Track weekly for best insights
6. **Consistent Practice**: Do exercises daily for 4-6 weeks

## 🏗️ File Structure

```
symmetry/
├── index.html          # Main HTML structure
├── style.css           # Styling and animations
├── app.js              # Core JavaScript logic
└── README.md           # This file
```

## 🔧 Settings

Access settings via the ⚙️ button in the bottom-right corner:
- **Analysis Sensitivity**: Adjust detection sensitivity (1-10)
- **Show Landmarks**: Toggle facial landmark visualization
- **Sound Effects**: Enable/disable audio feedback

## 📊 Understanding Your Scores

| Score Range | Rating | Description |
|-------------|--------|-------------|
| 90-100% | 🌟 Excellent | Outstanding symmetry |
| 80-89% | ✨ Good | Well-balanced features |
| 70-79% | ⚡ Moderate | Some asymmetry present |
| Below 70% | 💪 Needs Work | Significant asymmetry |

**Note**: Perfect symmetry (100%) is rare and not necessarily the goal. Most people have natural, slight asymmetries that are completely normal.

## 🤝 Contributing

This is a personal project, but suggestions are welcome! Feel free to:
- Report bugs
- Suggest new exercises
- Propose feature enhancements
- Share your results

## 📄 License

This project is free to use for personal, non-commercial purposes.

## 🙏 Acknowledgments

- **MediaPipe** by Google for the Face Mesh solution
- **Inter & Outfit** fonts by Google Fonts
- Facial exercise techniques from facial yoga practitioners

## 📞 Support

For issues or questions:
- Check your camera permissions
- Ensure you're using a supported browser
- Try refreshing the page
- Check the browser console for errors

---

**Made with ❤️ using MediaPipe and modern web technologies**

*Last updated: November 2025*
