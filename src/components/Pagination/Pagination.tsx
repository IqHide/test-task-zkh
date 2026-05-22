import { observer } from 'mobx-react-lite';
import styled from 'styled-components';
import { useStore } from '../../context/StoreContext';

const Wrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 4px;
  padding-top: 12px;
`;

const PageBtn = styled.button<{ $active?: boolean }>`
  min-width: 32px;
  height: 32px;
  padding: 0 6px;
  border-radius: 6px;
  border: 1px solid ${({ $active }) => ($active ? '#1976d2' : '#e0e0e0')};
  background: ${({ $active }) => ($active ? '#1976d2' : '#fff')};
  color: ${({ $active }) => ($active ? '#fff' : '#1a1a1a')};
  font-size: 13px;
  cursor: ${({ $active }) => ($active ? 'default' : 'pointer')};
  transition: background 0.15s, border-color 0.15s;

  &:hover:not(:disabled) {
    background: ${({ $active }) => ($active ? '#1976d2' : '#f5f5f5')};
  }

  &:disabled {
    color: #bdbdbd;
    cursor: not-allowed;
  }
`;

const Dots = styled.span`
  min-width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  color: #9e9e9e;
`;

function getPageNumbers(current: number, total: number): (number | '...')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages: (number | '...')[] = [];
  const addPage = (p: number) => {
    if (!pages.includes(p)) pages.push(p);
  };

  addPage(1);
  if (current > 3) pages.push('...');
  for (let p = Math.max(2, current - 1); p <= Math.min(total - 1, current + 1); p++) {
    addPage(p);
  }
  if (current < total - 2) pages.push('...');
  addPage(total);

  return pages;
}

export const Pagination = observer(() => {
  const store = useStore();
  const { currentPage, totalPages, isLoading } = store.metersStore;

  const goTo = (page: number) => {
    store.loadPage((page - 1) * 20);
  };

  if (totalPages <= 1) return null;

  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <Wrapper>
      {pages.map((p, i) =>
        p === '...' ? (
          <Dots key={`dots-${i}`}>...</Dots>
        ) : (
          <PageBtn
            key={p}
            $active={p === currentPage}
            disabled={isLoading || p === currentPage}
            onClick={() => goTo(p as number)}
          >
            {p}
          </PageBtn>
        )
      )}
    </Wrapper>
  );
});
