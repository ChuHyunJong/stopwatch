import React from 'react';
import styled from 'styled-components';

const Wrapper = styled.footer`
  display: flex;
  justify-content: center;
  align-items: center;
  color: #7a7a7a;
  background-color: #000;
  font-size: 0.95rem;
`;

function Footer() {
  return <Wrapper>Stopwatch App</Wrapper>;
}

export default Footer;
