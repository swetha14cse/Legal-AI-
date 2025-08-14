import React from "react";
import { Layout, Typography, Button, Row, Col } from "antd";
import { Link } from "react-router-dom";
import law2 from '../../Assets/law2.webp';
import './Home.css';

const { Content } = Layout;
const { Title, Paragraph } = Typography;

const Home = () => {
  return (
    <Layout  style={{minHeight: "100vh" ,  backgroundImage: `url(${law2})`,  backgroundPosition: 'center', }}>
      <Content className="home-content">
        <Row justify="center" align="middle">
          <Col xs={24} sm={20} md={16} lg={12}>
            <div className="home-card">
              <Title level={2} className="home-title">
                Legal AI
              </Title>
              <Paragraph className="home-paragraph">
                Welcome to the Legal Case Analysis Platform, designed to assist
                lawyers with accurate <strong>case prediction</strong> and <strong>summarization</strong>.
                Analyze case details and predict outcomes using AI-driven models.
              </Paragraph>
              <div>
                <Link to="/predict">
                  <Button type="primary" className="home-button-primary" style={{ marginRight: "10px" }}>
                    Predict Case Outcome
                  </Button>
                </Link>
                <Link to="/summarize">
                  <Button className="home-button-default">
                    Summarize Case
                  </Button>
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default Home;
