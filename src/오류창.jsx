import { useLocation, useNavigate } from "react-router-dom";
import "./프로젝트.css";

function Mistake() {
  const location = useLocation();
  const navigate = useNavigate();

  const trycount = () => {
    // 실패 직전의 기록을 그대로 다시 Project1에 넘겨줌
    navigate("/project", { state: location.state });
  };

  return (
    <div className="error-box">
      <h1>너무 빨라요</h1>
      <button className="back-button" onClick={trycount}>
        돌아가기
      </button>
    </div>
  );
}

export default Mistake;
