import React from 'react';
import Header from '../../shared/layouts/header/Header';
import Nav from '../../shared/layouts/nav/Nav';
import Footer from '../../shared/layouts/footer/Footer';
import styled from 'styled-components';
import { Outlet } from 'react-router-dom';

const Wrapper = styled.div`
  width: 100%;
  height: 100vh;
  height: 100dvh;
  background-color: #000;
  display: grid;
  grid-template-rows: 84px 76px 1fr 52px;
  overflow: hidden;
`;

const Main = styled.main`
  min-height: 0;
  overflow: hidden;
`;

function DefaultLayout() {
  return (
    <Wrapper>
      <Header />
      <Nav />
      <Main>
        <Outlet />
      </Main>
      <Footer />
    </Wrapper>
  );
}

export default DefaultLayout;
