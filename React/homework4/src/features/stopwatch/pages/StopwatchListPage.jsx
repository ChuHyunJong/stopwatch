import React, { useEffect } from 'react';
import useStopwatch from '../hooks/useStopwatch';
import StopwatchListText from '../components/list/StopwatchListText';
import StopwatchListTable from '../components/list/StopwatchListTable';
import styled from 'styled-components';

const PageWrapper = styled.div`
  width: 100%;
  height: 100%;
  background-color: #000;
  display: flex;
  justify-content: center;
  overflow: hidden;
`;

const Content = styled.div`
  width: 100%;
  max-width: 420px;
  height: 100%;
  display: grid;
  grid-template-rows: auto 1fr;
  padding: 8px 18px 12px 18px;
  box-sizing: border-box;
  min-height: 0;
`;

function StopwatchListPage() {
  const { loading, error, fetchStopwatchVoList } = useStopwatch();

  useEffect(() => {
    fetchStopwatchVoList();
  }, []);

  if (error) return <h1>error 발생</h1>;
  if (loading) return <h1>로딩중...</h1>;

  return (
    <PageWrapper>
      <Content>
        <StopwatchListText />
        <StopwatchListTable />
      </Content>
    </PageWrapper>
  );
}

export default StopwatchListPage;
