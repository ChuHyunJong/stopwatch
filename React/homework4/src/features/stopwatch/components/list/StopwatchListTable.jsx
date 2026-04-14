import React from 'react';
import useStopwatch from '../../hooks/useStopwatch';
import styled from 'styled-components';

const Wrapper = styled.div`
  min-height: 0;
  overflow-y: auto;
  margin-top: 14px;
  border-radius: 20px;
  background-color: #0d0d0f;
  border: 1px solid #252525;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  color: #f5f5f5;

  thead {
    position: sticky;
    top: 0;
    background-color: #161618;
    z-index: 1;
  }

  th,
  td {
    padding: 16px 10px;
    text-align: center;
    border-bottom: 1px solid #252525;
    font-size: 0.9rem;
  }

  th {
    color: #d0d0d0;
    font-weight: 700;
  }
`;

const DeleteButton = styled.button`
  padding: 7px 12px;
  border: none;
  border-radius: 10px;
  background-color: #2f2f2f;
  color: #f5f5f5;
  font-weight: 700;
  cursor: pointer;
`;

const EmptyBox = styled.div`
  height: 100%;
  min-height: 180px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #9a9a9a;
`;

function StopwatchListTable() {
  const { voList, deleteStopwatchById, fetchStopwatchVoList } = useStopwatch();

  async function handleDelete(id) {
    await deleteStopwatchById(id);
    await fetchStopwatchVoList();
  }

  if (!voList || voList.length === 0) {
    return (
      <Wrapper>
        <EmptyBox>저장된 기록이 없습니다.</EmptyBox>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <StyledTable>
        <thead>
          <tr>
            <th>번호</th>
            <th>기록 시간</th>
            <th>삭제</th>
          </tr>
        </thead>
        <tbody>
          {voList.map((vo) => {
            return (
              <tr key={vo.id}>
                <td>{vo.id}</td>
                <td>{vo.recordTime}</td>
                <td>
                  <DeleteButton onClick={() => handleDelete(vo.id)}>
                    삭제
                  </DeleteButton>
                </td>
              </tr>
            );
          })}
        </tbody>
      </StyledTable>
    </Wrapper>
  );
}

export default StopwatchListTable;
