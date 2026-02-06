import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import LayoutStyle from "./pages/LayoutStyle";
import FormTemplate from "./pages/FormTemplate";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/layout-style" element={<LayoutStyle />} />
        <Route path="/form" element={<FormTemplate />} />
      </Route>
    </Routes>
  );
}

export default App;
