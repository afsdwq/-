import "./프로젝트.css";
import Project1 from "./프로젝트1";
import { Navigate, BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { useState } from "react"; // ⬅️ 추가

function Project() {

  const [totalTrials, setTotalTrials] = useState(
    () => parseInt(localStorage.getItem("TotalTrials") || "5", 10)
  );

  return (
    <div className="project-container">
      <h1>반응속도 테스트</h1>

      <div className="control-row" style={{ marginBottom: 16 }}>
        <label style={{ marginRight: 8 }}>테스트 횟수</label>
        <select
          value={totalTrials}
          onChange={(e) => {
            const n = parseInt(e.target.value, 10);
            setTotalTrials(n);
          }}
          style={{ padding: "6px 10px" }}
        >
          <option value={3}>3회</option>
          <option value={5}>5회</option>
          <option value={10}>10회</option>
          <option value={20}>20회</option>
        </select>
      </div>

      <Link to="/project">
        <button className="start-button"
        onClick={() => {
            const n = Math.max(1, parseInt(totalTrials || 5, 10)); // 안전 가드
            localStorage.setItem("TotalTrials", String(n));        // ⬅️ 저장
          }}
        >
        시작하기</button>
      </Link>
    </div>
  );
}

export default Project;
