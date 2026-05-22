import { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import styled from 'styled-components';
import { StoreProvider, useStore } from './context/StoreContext';
import { MetersTable } from './components/MetersTable/MetersTable';
import { Pagination } from './components/Pagination/Pagination';

const Layout = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 24px;
  gap: 16px;
  background: #fff;
`;

const Title = styled.h1`
  font-size: 20px;
  font-weight: 700;
  color: #1a1a1a;
  flex-shrink: 0;
  margin: 0;
`;

const AppContent = observer(() => {
  const store = useStore();

  useEffect(() => {
    store.loadPage(0);
  }, [store]);

  return (
    <Layout>
      <Title>Список счётчиков</Title>
      <MetersTable />
      <Pagination />
    </Layout>
  );
});

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
