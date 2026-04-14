import React from 'react';
import styled from 'styled-components';

const Wrapper = styled.div`
  color: #f5f5f5;
  padding: 4px 0 8px 0;
`;

const Title = styled.h1`
  font-size: 1.9rem;
  font-weight: 800;
  margin: 0 0 8px 0;
`;

const Desc = styled.h3`
  font-size: 1rem;
  font-weight: 400;
  color: #a3a3a3;
  margin: 0;
`;

function StopwatchInsertText() {
  return (
    <Wrapper>
      <Title>스톱워치</Title>
      <Desc>시간을 측정하고 저장하세요.</Desc>
    </Wrapper>
  );
}

export default StopwatchInsertText;
