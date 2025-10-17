import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { LineChart, Line, CartesianGrid, XAxis, YAxis } from "recharts";
import "./결과창.css";  // ✅ CSS 파일 연결

function result() {
  const location = useLocation();

  const date = location.state;
  let a = 0;

  const MyChart = () => (
    <LineChart width={600} height={300} data={date}>
      <CartesianGrid />
      <Line dataKey="time" />
      <XAxis dataKey="count" />
      <YAxis />
    </LineChart>
  );

  console.log(date);

  return (
    <div className="result-container">
      <h1 className="result-title">반응속도 결과</h1>

      <div className="result-chart">{MyChart()}</div>

      {date.map((Result) => {
        a += Result.time;
        return null; // map은 return 필요
      })}

      <p className="result-average">평균 반응속도: {Math.round(a / 5)} ms</p>

      <div className="result-buttons">
        <Link to="/">
          <button>홈으로</button>
        </Link>
        <Link to="/project">
          <button>다시하기</button>
        </Link>
      </div>
    </div>
  );
}

export default result;
