import React from 'react';
import styled from 'styled-components';

const BtnArea = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 92px);
  justify-content: center;
  gap: 14px 18px;
  padding-bottom: 6px;
`;

const CircleButton = styled.button`
  width: 92px;
  height: 92px;
  border-radius: 50%;
  border: 1px solid #3a3a3a;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  color: ${({ $variant }) => ($variant === 'start' ? '#22c55e' : '#f1f1f1')};
  background-color: ${({ $variant }) =>
    $variant === 'start' ? '#0f2a18' : '#232326'};

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

function StopwatchInsertButtons({
  onStart,
  onStop,
  onReset,
  onSave,
  isRunning,
}) {
  return (
    <BtnArea>
      <CircleButton onClick={onReset}>초기화</CircleButton>
      <CircleButton onClick={onStop} disabled={!isRunning}>
        정지
      </CircleButton>
      <CircleButton $variant="start" onClick={onStart} disabled={isRunning}>
        시작
      </CircleButton>
      <CircleButton onClick={onSave}>저장</CircleButton>
    </BtnArea>
  );
}

export default StopwatchInsertButtons;
