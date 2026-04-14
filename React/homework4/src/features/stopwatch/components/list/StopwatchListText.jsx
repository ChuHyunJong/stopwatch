import React from 'react';
import styled from 'styled-components';

const Wrapper = styled.div`
  width: 100%;
  max-width: 760px;
  margin: 0 auto 24px auto;
  color: #f5f5f5;
`;

const Title = styled.h1`
  font-size: 2.2rem;
  font-weight: 800;
  margin-bottom: 10px;
`;

const Desc = styled.h3`
  font-size: 1rem;
  font-weight: 400;
  color: #a3a3a3;
`;

function StopwatchListText() {
  return (
    <Wrapper>
      <Title>기록 목록</Title>
      <Desc>저장된 스톱워치 기록입니다.</Desc>
    </Wrapper>
  );
}

export default StopwatchListText;
