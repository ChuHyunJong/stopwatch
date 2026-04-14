import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const StyledLink = styled(Link)`
  min-width: 104px;
  height: 52px;
  padding: 0 16px;
  border-radius: 16px;
  font-size: 1.1rem;
  text-decoration: none;
  font-weight: 700;
  background-color: #1b1b1d;
  color: #f5f5f5;
  border: 1px solid #2f2f2f;
  display: flex;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
`;

function NavItem({ url, str }) {
  return <StyledLink to={url}>{str}</StyledLink>;
}

export default NavItem;
