import React, { useEffect, useRef, useState } from 'react';
import StopwatchInsertText from '../components/insert/StopwatchInsertText';
import StopwatchInsertDisplay from '../components/insert/StopwatchInsertDisplay';
import StopwatchInsertButtons from '../components/insert/StopwatchInsertButtons';
import useStopwatch from '../hooks/useStopwatch';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const PageWrapper = styled.div`
  width: 100%;
  height: 100%;
  background-color: #000;
  display: flex;
  justify-content: center;
  align-items: stretch;
  overflow: hidden;
`;

const Content = styled.div`
  width: 100%;
  max-width: 420px;
  height: 100%;
  display: grid;
  grid-template-rows: auto 1fr auto;
  padding: 8px 18px 12px 18px;
  box-sizing: border-box;
`;

function StopwatchInsertPage() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  const { saveStopwatch } = useStopwatch();
  const navigate = useNavigate();

  function formatTime(totalSeconds) {
    const hour = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const minute = String(Math.floor((totalSeconds % 3600) / 60)).padStart(
      2,
      '0'
    );
    const second = String(totalSeconds % 60).padStart(2, '0');
    return `${hour}:${minute}:${second}`;
  }

  function handleStart() {
    if (isRunning) return;
    setIsRunning(true);
    intervalRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  }

  function handleStop() {
    clearInterval(intervalRef.current);
    setIsRunning(false);
  }

  function handleReset() {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setSeconds(0);
  }

  async function handleSave() {
    const recordTime = formatTime(seconds);

    if (seconds === 0) {
      alert('0초는 저장할 수 없습니다.');
      return;
    }

    await saveStopwatch({ recordTime });
    alert('저장 성공!');
    navigate('/stopwatch/list');
  }

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <PageWrapper>
      <Content>
        <StopwatchInsertText />
        <StopwatchInsertDisplay formattedTime={formatTime(seconds)} />
        <StopwatchInsertButtons
          onStart={handleStart}
          onStop={handleStop}
          onReset={handleReset}
          onSave={handleSave}
          isRunning={isRunning}
        />
      </Content>
    </PageWrapper>
  );
}

export default StopwatchInsertPage;
