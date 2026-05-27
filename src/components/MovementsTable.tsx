import { Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { Movement } from '../types';
import dayjs from 'dayjs';

interface MovementsTableProps {
  data: Movement[];
  loading: boolean;
  total: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number, size: number) => void;
}

export const MovementsTable = ({ data, loading, total, currentPage, pageSize, onPageChange }: MovementsTableProps) => {
  const safeData = Array.isArray(data) ? data : [];
  
  const columns: ColumnsType<Movement> = [
    {
      title: 'Date/Time',
      dataIndex: 'timestamp',
      key: 'timestamp',
      render: (timestamp: string) => dayjs(timestamp).format('YYYY-MM-DD HH:mm:ss'),
      sorter: (a, b) => dayjs(a.timestamp).unix() - dayjs(b.timestamp).unix(),
    },
    {
      title: 'SKU',
      dataIndex: 'sku',
      key: 'sku',
    },
    {
      title: 'Movement Type',
      dataIndex: 'movementType',
      key: 'movementType',
      render: (type: string) => (
        <span style={{
          color: type === 'IN' ? '#52c41a' : '#ff4d4f',
          fontWeight: 500,
        }}>
          {type}
        </span>
      ),
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
      align: 'right',
    },
  ];

  return (
    <div style={{ marginBottom: 24, padding: 24, background: '#fff', borderRadius: 8 }}>
      <h3 style={{ marginBottom: 16 }}>Stock Movements</h3>
      <Table
        columns={columns}
        dataSource={safeData}
        rowKey="id"
        loading={loading}
        pagination={{
          current: currentPage,
          pageSize: pageSize,
          total: total,
          showSizeChanger: true,
          showTotal: (total) => `Total ${total} movements`,
          onChange: onPageChange,
        }}
      />
    </div>
  );
};
