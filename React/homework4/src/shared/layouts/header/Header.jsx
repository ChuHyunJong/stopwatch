import React from 'react';
import styled from 'styled-components';

const Wrapper = styled.header`
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  background-color: #000;
  font-size: 2rem;
  font-weight: 800;
`;

function Header() {
  return <Wrapper>Stopwatch</Wrapper>;
}

export default Header;
