import { useEffect, useRef, useState } from "react";
import { LineChart, Line } from "recharts";
import "./프로젝트.css";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Project1() {
  const [isLoading, setIsLoading] = useState(false);
  const [Loading, setLoading] = useState(false);
  const [Click, setClick] = useState(false);

  const TOTAL_TRIALS = parseInt(localStorage.getItem("TotalTrials") || "5", 10);

  const [result1, setresult1] = useState([]);
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem("Count");
    return savedCount ? parseInt(savedCount, 10) : 0;
  });

  const [count1, setCount1] = useState(3);
  const [Time1, setTime] = useState([]);

  const a = Math.random() * 5000 + 500;
  const navigate = useNavigate();
  const location = useLocation();

  // ⏺ Mistake에서 돌아왔을 때 state 복원
  useEffect(() => {
    if (location.state) {
      setresult1(location.state.result1 || []);
      setCount(location.state.count || 0);
      setTime(location.state.Time1 || []);
    }
  }, [location.state]);

  useEffect(() => {
    if (count < TOTAL_TRIALS && isLoading === false && Click === false) {
      setTimeout(() => {
        setIsLoading(true);
      }, a);
    }
  }, [Click]);

  const [initialTime, setInitialTime] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [savedTime, setSavedTime] = useState(0);
  const interval = useRef();

  const formatTimeDelta = (timedelta) => {
    const [ms, ss, mm, hh] = [
      parseInt(timedelta) % 100,
      parseInt(timedelta / 1000) % 60,
      parseInt(timedelta / (60 * 1000)) % 60,
      parseInt(timedelta / (60 * 60 * 1000)),
    ].map((x) =>
      x.toLocaleString("en-US", {
        minimumIntegerDigits: 2,
        useGrouping: false,
      })
    );
    return `${hh}:${mm}:${ss}:${ms}`;
  };

  useEffect(() => {
    const time = new Date().getTime();
    setCurrentTime(time);
    setInitialTime(time);
  }, []);

  useEffect(() => {
    if (isLoading) {
      const time = new Date().getTime();
      setInitialTime(time);
      setCurrentTime(time);
      interval.current = setInterval(() => {
        setCurrentTime(new Date().getTime());
      }, 10);
    }
  }, [isLoading]);

  useEffect(() => {
    localStorage.setItem("Count", count.toString());
    if (count === TOTAL_TRIALS) {
      navigate("/result", { state: result1 });
      setCount(0);
    }
  }, [count]);

  const onStop = () => {
    setClick(true);
    clearInterval(interval.current);
    setSavedTime(currentTime - initialTime);
    const b = parseFloat(currentTime - initialTime);
    setTime((prev) => [...prev, b]);
    const time = new Date().getTime();
    setCurrentTime(time);
    setInitialTime(time);
    setSavedTime(0);
    setCount(count + 1);
    let a = count + 1;
    setresult1((prev) => [...prev, { count: a + "번째", time: b }]);
  };

  useEffect(() => {
    if (Click) {
      setCount1(3);
      let c = 3;
      const timer = setInterval(() => {
        if (c > 0) {
          c -= 1;
          let a = c;
          setCount1(a);
          if (c === 0) {
            setClick(false);
          }
        }
      }, 1000);
      setIsLoading(false);
      return () => {
        clearInterval(timer);
      };
    }
  }, [Click]);

  // ❌ 잘못 눌렀을 때 (빨간 버튼)
  const onMistake = () => {
    navigate("/Mistake", { state: { result1, count, Time1 } });
  };

  return (
    <div className="container">
      <Link to="/">
        <button className="back-button" onClick={() => setCount(0)}>
          돌아가기
        </button>
      </Link>
      {Click ? (
        <h1>잠깐 쉬는 시간~{count1}</h1>
      ) : (
        <h1>초록색 버튼일때에 눌러누세요</h1>
      )}
      {isLoading ? (
        <button onClick={onStop} className="button-green"></button>
      ) : (
        <button
          disabled={count1 > 0}
          onClick={onMistake}
          className="button-red"
        ></button>
      )}
      <p>{formatTimeDelta(currentTime - initialTime + savedTime)}</p>
      <p>
        {count === 0 ? (
          ""
        ) : (
          <p>
            {count} 번째: {Time1[Time1.length - 1]}ms
          </p>
        )}
      </p>
      <p>남은 횟수: {Math.max(TOTAL_TRIALS - count, 0)}회</p>
    </div>
  );
}

export default Project1;
