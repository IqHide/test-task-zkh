import { observer } from 'mobx-react-lite';
import styled from 'styled-components';
import { useStore } from '../../context/StoreContext';
import {
  formatDate,
  formatAutomatic,
  formatValues,
  getMeterTypeInfo,
} from '../../utils/formatters';

interface Props {
  meterId: string;
  index: number;
}

const Tr = styled.tr`
  position: relative;
  border-bottom: 1px solid #f0f0f0;
  background: #fff;
  transition: background 0.15s;

  &:hover {
    background: #fff5f5;
  }

  &:hover .delete-btn {
    opacity: 1;
  }
`;

const Td = styled.td`
  padding: 14px 12px;
  font-size: 14px;
  color: #1a1a1a;
  vertical-align: middle;
`;

const TypeCell = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

const DeleteBtn = styled.button`
  opacity: 0;
  transition: opacity 0.15s;
  border: none;
  background: #fdecea;
  border-radius: 8px;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #e53935;
  font-size: 16px;

  &:hover {
    background: #ffcdd2;
  }

  &:disabled {
    background: #f5f5f5;
    color: #bdbdbd;
    cursor: not-allowed;
  }
`;

const TrashIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14H6L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4h6v2" />
  </svg>
);

export const MeterRow = observer(({ meterId, index }: Props) => {
  const { metersStore, areasStore } = useStore();
  const meter = metersStore.meters.find((m) => m.id === meterId);

  if (!meter) return null;

  const area = areasStore.areas.get(meter.area.id);
  const typeInfo = getMeterTypeInfo(meter._type);
  const isDeleting = metersStore.isDeleting === meterId;

  const address = area
    ? `${area.house.address}, ${area.str_number_full}`
    : '...';

  return (
    <Tr>
      <Td>{index}</Td>
      <Td>
        <TypeCell>
          <span>{typeInfo.icon}</span>
          <span style={{ color: typeInfo.color, fontWeight: 500 }}>
            {typeInfo.label}
          </span>
        </TypeCell>
      </Td>
      <Td>{formatDate(meter.installation_date)}</Td>
      <Td>{formatAutomatic(meter.is_automatic)}</Td>
      <Td>{formatValues(meter.initial_values)}</Td>
      <Td>{address}</Td>
      <Td>{meter.description ?? '—'}</Td>
      <Td style={{ textAlign: 'right', padding: '8px 12px' }}>
        <DeleteBtn
          className="delete-btn"
          disabled={isDeleting}
          onClick={() => metersStore.deleteMeter(meterId)}
          title="Удалить счётчик"
        >
          {isDeleting ? '...' : <TrashIcon />}
        </DeleteBtn>
      </Td>
    </Tr>
  );
});
