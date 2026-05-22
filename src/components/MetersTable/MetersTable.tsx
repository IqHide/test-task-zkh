import { observer } from 'mobx-react-lite';
import styled from 'styled-components';
import { useStore } from '../../context/StoreContext';
import { MeterRow } from './MeterRow';

const Wrapper = styled.div`
  flex: 1;
  overflow: hidden;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
`;

const ScrollArea = styled.div`
  overflow-y: auto;
  flex: 1;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
`;

const colWidths = ['4%', '9%', '10%', '10%', '11%', '34%', '16%', '6%'];

const Th = styled.th`
  padding: 12px 12px;
  text-align: left;
  font-size: 13px;
  font-weight: 500;
  color: #9e9e9e;
  background: #fff;
  position: sticky;
  top: 0;
  z-index: 1;
  border-bottom: 1px solid #e0e0e0;
  white-space: nowrap;
`;

const EmptyRow = styled.tr`
  td {
    padding: 40px;
    text-align: center;
    color: #9e9e9e;
    font-size: 14px;
  }
`;

const COLUMNS = [
  '№',
  'Тип',
  'Дата установки',
  'Автоматический',
  'Текущие показания',
  'Адрес',
  'Примечание',
  '',
];

export const MetersTable = observer(() => {
  const { metersStore } = useStore();
  const { meters, isLoading, offset } = metersStore;

  return (
    <Wrapper>
      <ScrollArea>
        <Table>
          <colgroup>
            {colWidths.map((w, i) => (
              <col key={i} style={{ width: w }} />
            ))}
          </colgroup>
          <thead>
            <tr>
              {COLUMNS.map((col, i) => (
                <Th key={i}>{col}</Th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <EmptyRow>
                <td colSpan={8}>Загрузка...</td>
              </EmptyRow>
            ) : meters.length === 0 ? (
              <EmptyRow>
                <td colSpan={8}>Нет данных</td>
              </EmptyRow>
            ) : (
              meters.map((meter, i) => (
                <MeterRow
                  key={meter.id}
                  meterId={meter.id}
                  index={offset + i + 1}
                />
              ))
            )}
          </tbody>
        </Table>
      </ScrollArea>
    </Wrapper>
  );
});
