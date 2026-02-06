import { Outlet } from "react-router-dom";
import { Select,Button } from "antd";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./App.scss";

const { Option } = Select;

const Layout = () => {
  const navigate = useNavigate();
  const { i18n, t } = useTranslation();

  const currentLang = i18n.language.startsWith("th") ? "th" : "en";

  return (
    <div className="app-container">
      <div className="sidebar">
        <div className="lang-switch">
          <Select
            value={currentLang}
            onChange={(lng) => i18n.changeLanguage(lng)}
            size="small"
          >
            <Option value="en">{t("langEn")}</Option>
            <Option value="th">{t("langTh")}</Option>
          </Select>
        </div>
        <Button onClick={() => navigate("/")} style={{ marginTop: 10 }} >
          {t("btnHome")}
        </Button>
      </div>
      <Outlet />
    </div>
  );
};

export default Layout;
