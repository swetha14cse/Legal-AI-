// import React, { useState } from "react";
// import axios from "../axiosInstance";

// const Summarize = () => {
//   const [caseText, setCaseText] = useState("");
//   const [summary, setSummary] = useState("");

//   const handleSummarize = async () => {
//     try {
//       const response = await axios.post("/summarize", { text: caseText });
//       setSummary(response.data.summary);
//     } catch (error) {
//       console.error("Error summarizing text", error);
//       setSummary("Failed to summarize the text.");
//     }
//   };

//   return (
//     <div className="container">
//       <h2>Summarize Case</h2>
//       <textarea
//         rows="6"
//         placeholder="Enter case details..."
//         value={caseText}
//         onChange={(e) => setCaseText(e.target.value)}
//       />
//       <button onClick={handleSummarize}>Summarize</button>
//       {summary && (
//         <div className="result-box">
//           <h3>Summary</h3>
//           <p>{summary}</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Summarize;


import React, { useState } from "react";
import { Layout, Menu, Card, Row, Col, Input, Button, Typography } from "antd";
import axios from "axios";
import "./Summarize.css"; // Import the external CSS file
import law4 from "../../Assets/law4.jpg";

const { Header, Content } = Layout;
const { TextArea } = Input;
const { Title } = Typography;

const Summarize = () => {
  const [caseDetails, setCaseDetails] = useState("");
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  // const handleSummarize = async () => {
  //   try {
  //     const response = await axios.post("/summarize", { input });
  //     setResult(response.data.result);
  //   } catch (error) {
  //     console.error("Error during summarization:", error);
  //   }
  // };
 const handleSummarize = async () => {
    // setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/summarize", {
        text: caseDetails,
      });
      setSummary(response.data.summary);
    } catch (error) {
      console.error("Error summarizing case", error);
      setSummary("Failed to summarize the case.");
    }
    // setLoading(false);
  };
  return (
    <Layout className="summarize-layout" style={{ minHeight:"100vh", backgroundImage: `url(${law4})`}}>

      <Content className="summarize-content">
        <Row justify="center">
          <Col xs={24} sm={20} md={16} lg={12}>
            <Card className="summarize-card" title={<Title level={3}>Case Summarization</Title>}>
              <TextArea
                rows={6}
                value={caseDetails}
                onChange={(e) => setCaseDetails(e.target.value)}
                placeholder="Enter case details here..."
                className="summarize-input"
              />

              {/* <Button type="primary" block onClick={handleSummarize} className="summarize-button">
                Summarize
              </Button> */}
               <Button type="primary" block onClick={handleSummarize} className="summarize-button">
                 Summarize Case          </Button>

              {summary && (
                <Card className="summarize-result-card">
                  <Title level={5}>Summarization Result:</Title>
                  <p>{summary}</p>
                </Card>
              )}
            </Card>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default Summarize;

