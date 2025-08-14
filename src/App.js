// import React, { useState } from "react";
// import axios from "axios";
// import "./styles.css"; // Import the CSS file

// function App() {
//   const [caseDetails, setCaseDetails] = useState("");
//   const [prediction, setPrediction] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handlePredict = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.post("http://localhost:5000/predict", {
//         text: caseDetails,
//       });
//       setPrediction(response.data);
//     } catch (error) {
//       console.error("Error fetching prediction", error);
//       setPrediction({ error: "Failed to get prediction" });
//     }
//     setLoading(false);
//   };

//   return (
//     <div className="app-container">
//       {/* Navigation Bar */}
//       <nav className="navbar">
//         <h1>Court Judgment Prediction</h1>
//       </nav>

//       {/* Main Content */}
//       <div className="content">
//         <textarea
//           className="input-box"
//           rows="6"
//           placeholder="Enter case details..."
//           value={caseDetails}
//           onChange={(e) => setCaseDetails(e.target.value)}
//         ></textarea>

//         <button onClick={handlePredict} className="predict-btn">
//           {loading ? "Predicting..." : "Predict Outcome"}
//         </button>

//         {/* Prediction Result */}
//         {prediction && (
//           <div className="result-box">
//             <h2>Prediction Result</h2>
//             {prediction.error ? (
//               <p className="error-text">{prediction.error}</p>
//             ) : (
//               <>
//                 <p>
//                   Outcome: <span className="bold">{prediction.outcome}</span>
//                 </p>
//                 <p className="confidence">Confidence: {prediction.confidence}%</p>
//               </>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;

// import React, { useState } from "react";
// import axios from "axios";
// import "./styles.css"; // Import custom CSS

// function App() {
//   const [caseDetails, setCaseDetails] = useState("");
//   const [summary, setSummary] = useState(null);
//   const [prediction, setPrediction] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleSummarize = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.post("http://localhost:5000/summarize", {
//         text: caseDetails,
//       });
//       setSummary(response.data.summary);
//     } catch (error) {
//       console.error("Error summarizing case", error);
//       setSummary("Failed to summarize the case.");
//     }
//     setLoading(false);
//   };

//   const handlePredict = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.post("http://localhost:5000/predict", {
//         text: caseDetails,
//       });
//       setPrediction(response.data);
//       console.log(response.data);
//     } catch (error) {
//       console.error("Error fetching prediction", error);
//       setPrediction({ error: "Failed to get prediction" });
//     }
//     setLoading(false);
//   };

//   return (
//     <div className="app-container">
//       {/* Navigation Bar */}
//       <nav className="navbar">
//         <h1>Legal Case Summarization & Prediction</h1>
//       </nav>

//       {/* Main Content */}
//       <div className="content">
//         <textarea
//           className="input-box"
//           rows="6"
//           placeholder="Enter case details..."
//           value={caseDetails}
//           onChange={(e) => setCaseDetails(e.target.value)}
//         ></textarea>

//         <div className="button-group">
//           <button onClick={handleSummarize} className="btn summarize-btn">
//             {loading ? "Summarizing..." : "Summarize Case"}
//           </button>

//           <button onClick={handlePredict} className="btn predict-btn">
//             {loading ? "Predicting..." : "Predict Outcome"}
//           </button>
//         </div>

//         {/* Summary Result */}
//         {summary && (
//           <div className="result-box">
//             <h2>Case Summary</h2>
//             <p>{summary}</p>
//           </div>
//         )}

//         {/* Prediction Result */}
//         {prediction && (
//           <div className="result-box">
//             <h2>Prediction Result</h2>
//             {prediction.error ? (
//               <p className="error-text">{prediction.error}</p>
//             ) : (
//               <>
//                 <p>
//                   Popularity: <span className="bold">{prediction.outcome}</span>
//                 </p>
//                 <p className="confidence"
//                 style={{color: prediction.confidence<70 ? "red":"green"}} >
//                    Success Rate: {prediction.confidence}%
//                 </p>

//                 {/* <p className="rating">
//                   Rating: {"⭐".repeat(Math.round(prediction.confidence / 20))}
//                 </p> */}
//               </>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;


import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import { Layout, Menu } from "antd";
import Predict from "./components/Predict/Predict";
import Summarize from "./components/Summarize/Summarize";
import Home from "./components/Home/Home";
import './App.css';
const { Header } = Layout;

const App = () => {
  return (
    <Router>
    <Layout style={{ minHeight: "100vh" }}>
      {/* Navbar */}
      <Header className="navbar">
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={["1"]}
          className="navbar-menu"
        >
          <Menu.Item key="1">
            <Link to="/">Home</Link>
          </Menu.Item>
          <Menu.Item key="2">
            <Link to="/predict">Predict</Link>
          </Menu.Item>
          <Menu.Item key="3">
            <Link to="/summarize">Summarize</Link>
          </Menu.Item>
        </Menu>
      </Header>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/predict" element={<Predict />} />
        <Route path="/summarize" element={<Summarize />} />
      </Routes>
    </Layout>
  </Router>
  );
};

export default App;


