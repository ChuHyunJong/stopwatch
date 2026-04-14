import React from 'react';
import styled from 'styled-components';

const StyledDiv = styled.div`
  width: 100%;
  min-height: 0;
  margin: 12px 0;
  border-radius: 24px;
  background-color: #0d0d0f;
  border: 1px solid #252525;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const TimeText = styled.h1`
  font-size: clamp(2.8rem, 12vw, 4.6rem);
  font-weight: 300;
  color: #f5f5f5;
  letter-spacing: 1px;
  margin: 0;
`;

function StopwatchInsertDisplay({ formattedTime }) {
  return (
    <StyledDiv>
      <TimeText>{formattedTime}</TimeText>
    </StyledDiv>
  );
}

export default StopwatchInsertDisplay;
