import { DatePicker, Select, Button, Space } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import dayjs, { Dayjs } from 'dayjs';
import type { Filters } from '../types';

const { RangePicker } = DatePicker;

interface FiltersPanelProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  onApply: () => void;
}

export const FiltersPanel = ({ filters, onFiltersChange, onApply }: FiltersPanelProps) => {
  const handleDateChange = (dates: [Dayjs | null, Dayjs | null] | null) => {
    if (dates && dates[0] && dates[1]) {
      onFiltersChange({
        ...filters,
        from: dates[0].format('YYYY-MM-DD'),
        to: dates[1].format('YYYY-MM-DD'),
      });
    }
  };

  const handleTypeChange = (value: 'ALL' | 'IN' | 'OUT') => {
    onFiltersChange({ ...filters, type: value });
  };

  return (
    <div style={{ marginBottom: 24, padding: 24, background: '#fff', borderRadius: 8 }}>
      <h3 style={{ marginBottom: 16 }}>Filters</h3>
      <Space size="middle" wrap>
        <div>
          <label style={{ display: 'block', marginBottom: 8 }}>Date Range</label>
          <RangePicker
            value={[
              filters.from ? dayjs(filters.from) : null,
              filters.to ? dayjs(filters.to) : null,
            ]}
            onChange={handleDateChange}
            format="YYYY-MM-DD"
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 8 }}>Movement Type</label>
          <Select
            value={filters.type}
            onChange={handleTypeChange}
            style={{ width: 150 }}
            options={[
              { value: 'ALL', label: 'All' },
              { value: 'IN', label: 'IN' },
              { value: 'OUT', label: 'OUT' },
            ]}
          />
        </div>
        <div style={{ alignSelf: 'flex-end' }}>
          <Button
            type="primary"
            icon={<SearchOutlined />}
            onClick={onApply}
            disabled={!filters.from || !filters.to}
          >
            Apply Filters
          </Button>
        </div>
      </Space>
    </div>
  );
};
