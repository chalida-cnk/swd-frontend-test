import { Card, Col, Row } from "antd";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Home() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <Row className="home-wrapper">
      <Col>
        <Card
          className="card"
          onClick={() => navigate("/layout-style")}
        >
          <h3>{t("test1")}</h3>
          <p>{t("test1Desc")}</p>
        </Card>
      </Col>
      <Col>
        <Card className="card"
          onClick={() => navigate("/form")}
        >
          <h3>{t("test2")}</h3>
          <p>{t("test2Desc")}</p>
        </Card>
      </Col>
      <Col>
        <Card className="card"
          onClick={() => navigate("/form")}
        >
          <h3>{t("test3")}</h3>
          <p>{t("test3Desc")}</p>
        </Card>
      </Col>
    </Row>
  );
}

export default Home;
