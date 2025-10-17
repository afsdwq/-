import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

import Project from "./프로젝트";
import Project1 from "./프로젝트1";
import Result from "./결과창";
import Mistake from "./오류창";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Project />} />
          <Route path="/project" element={<Project1 />} />
          <Route path="/result" element={<Result />} />
          <Route path="/mistake" element={<Mistake />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
