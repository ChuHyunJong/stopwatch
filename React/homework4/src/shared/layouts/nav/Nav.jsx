import React from 'react';
import NavItem from './NavItem';
import styled from 'styled-components';

const StyledNav = styled.nav`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  background-color: #000;
  padding: 0 16px;
`;

function Nav() {
  return (
    <StyledNav>
      <NavItem url="/stopwatch/insert" str="스톱워치" />
      <NavItem url="/stopwatch/list" str="기록 목록" />
    </StyledNav>
  );
}

export default Nav;
