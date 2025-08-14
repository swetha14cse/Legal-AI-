// import React, { useState } from "react";
// import axios from "../axiosInstance.js";


// const Predict = () => {
//   const [caseDetails, setCaseDetails] = useState("");
//   const [prediction, setPrediction] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handlePredict = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.post("/predict", { text: caseDetails });
//       setPrediction(response.data);
//     } catch (error) {
//       console.error("Error fetching prediction", error);
//       setPrediction({ error: "Failed to get prediction" });
//     }
//     setLoading(false);
//   };

//   return (
//     <div className="container">
//       <h2>Predict Case Outcome</h2>
//       <textarea
//         rows="6"
//         placeholder="Enter case details..."
//         value={caseDetails}
//         onChange={(e) => setCaseDetails(e.target.value)}
//       />
//       <button onClick={handlePredict}>
//         {loading ? "Predicting..." : "Predict Outcome"}
//       </button>

//       {prediction && (
//         <div className="result-box">
//           <h3>Prediction Result</h3>
//           {prediction.error ? (
//             <p className="error-text">{prediction.error}</p>
//           ) : (
//             <>
//               <p>Outcome: <span className="bold">{prediction.outcome}</span></p>
//               <p style={{ color: prediction.confidence < 70 ? "red" : "green" }}>
//                 Success Rate: {prediction.confidence}%
//               </p>
//             </>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Predict;

import React from "react";
import { Layout, Menu, Card, Row, Col, Input, Button, Typography } from "antd";
import { useState } from "react";
import axios from "axios";
import "./Predict.css"; // Import the external CSS file
import law3 from "../../Assets/law3.jpg";
const { Header, Content } = Layout;
const { TextArea } = Input;
const { Title } = Typography;

const Predict = () => {
  const [caseDetails, setCaseDetails] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

   const handlePredict = async () => {
      setLoading(true);
      try {
        const response = await axios.post("http://localhost:5000/predict", {
          text: caseDetails,
        });
        setPrediction(response.data);
        console.log(response.data);
      } catch (error) {
        console.error("Error fetching prediction", error);
        setPrediction({ error: "Failed to get prediction" });
      }
      setLoading(false);
    };

  return (
    <Layout className="predict-layout" style={{ minHeight: "100vh",backgroundImage:`url(${law3})` ,}}>
      <Content className="predict-content">
        <Row justify="center">
          <Col xs={24} sm={20} md={16} lg={12}>
            <Card className="predict-card" title={<Title level={3}>Case Prediction</Title>}>
              <TextArea
                rows={6}
                value={caseDetails}
                onChange={(e) =>  setCaseDetails(e.target.value)}
                placeholder="Enter case details here..."
                className="predict-input"
              />

              <Button type="primary" block onClick={handlePredict} className="predict-button">
                Predict Outcome
              </Button>

              {prediction && (
                <Card className="predict-result-card">
                  <Title level={5}>Prediction Result:</Title>
                  {prediction.error ? (
              <p className="error-text">{prediction.error}</p>
            ) : (
              <>
                <p>
                  Popularity: <span className="bold">{prediction.outcome}</span>
                </p>
                <p className="confidence"
                style={{color: prediction.confidence<70 ? "red":"green"}} >
                   Success Rate: {prediction.confidence}%
                </p>

                {/* <p className="rating">
                  Rating: {"⭐".repeat(Math.round(prediction.confidence / 20))}
                </p> */}
              </>
            )}
                </Card>
              )}
            </Card>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default Predict;

