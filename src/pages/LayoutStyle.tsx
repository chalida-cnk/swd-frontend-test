import { Row, Col } from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";

type Shape = {
  id: number;
  type: string;
};

/* ---------- Bottom shapes ---------- */
const bottomShapesInit: Shape[] = [
  { id: 5, type: "square" },
  { id: 6, type: "circle" },
  { id: 7, type: "oval" },
  { id: 8, type: "trapezoid" },
  { id: 9, type: "parallelogram" },
];

function LayoutStyle() {
  const { t } = useTranslation();
  const [bottomShapes, setBottomShapes] = useState<Shape[]>(bottomShapesInit);
  const [swap, setSwap] = useState(false);

  /* ---------- 1. Move Shape (rotate left) ---------- */
  const moveShape = () => {
    setBottomShapes((prev) => {
      if (prev.length === 0) return prev;
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  /* ---------- 2–3. Move Position ---------- */
  const moveUp = () => setSwap(false);
  const moveDown = () => setSwap(true);

  /* ---------- 4. Shuffle ---------- */
  const shuffle = () => {
    setBottomShapes((prev) => [...prev].sort(() => Math.random() - 0.5));
  };

  return (
    <div className="layoutStyle-page">
      <div className="page-title">{t("layoutTitle")}</div>

      {/* ================= Top Section ================= */}
      <Row className="row-top">
        {/* Move shape (left) */}
        <Col>
          <div className="shape-wrapper">
            <div
              className="shape-box shape-large clickable"
              onClick={moveShape}
            >
              <div className="triangle-left arrow-shape" />
            </div>
            <div className="action-label">{t("moveShape")}</div>
          </div>
        </Col>

        {/* Move position (up / down) */}
        <Col>
          <div className="shape-wrapper">
   
            <div className="shape-box shape-large">
              <div className="btn-group-horizontal">
  
                <div
                  className="clickable"
                  onClick={moveUp}
                >
                  <div className="triangle-up arrow-shape" />
                </div>

         
                <div
                  className="clickable"
                  onClick={moveDown}
                >
                  <div className="triangle-down arrow-shape" />
                </div>
              </div>
            </div>

            <div className="action-label">{t("movePosition")}</div>
          </div>
        </Col>

        {/* Move shape (right) */}
        <Col>
          <div className="shape-wrapper">
            <div
              className="shape-box shape-large clickable"
              onClick={moveShape}
            >
              <div className="triangle-right arrow-shape" />
            </div>
            <div className="action-label">{t("moveShape")}</div>
          </div>
        </Col>
      </Row>

      {/* ================= Bottom Section ================= */}
      <Row
        className="row-bottom"
        style={{ flexDirection: swap ? "column-reverse" : "column" }}
      >
        <Col>
          <Row justify="center">
            {bottomShapes.slice(0, 3).map((s) => (
              <Col key={s.id}>
                <div
                  className="shape-box shape-small clickable"
                  onClick={shuffle}
                >
                  <div className={s.type} />
                </div>
              </Col>
            ))}
          </Row>
        </Col>
        
        <Col>
          <Row justify="center">
            {bottomShapes.slice(3).map((s) => (
              <Col key={s.id}>
                <div
                  className="shape-box shape-small clickable"
                  onClick={shuffle}
                >
                  <div className={s.type} />
                </div>
              </Col>
            ))}
          </Row>
        </Col>
        
      </Row>
    </div>
  );
}

export default LayoutStyle;
