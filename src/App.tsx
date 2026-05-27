import { useState, useEffect } from 'react';
import { ConfigProvider, Upload, Button, message, Alert, Card } from 'antd';
import type { UploadFile } from 'antd';
import { UploadOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { FiltersPanel } from './components/FiltersPanel';
import { MovementsTable } from './components/MovementsTable';
import { MovementPieChart } from './components/MovementPieChart';
import { TimeSeriesChart } from './components/TimeSeriesChart';
import { verifyFile, computeSHA256, readFileAsJSON, readFileAsText, getMovements } from './api';
import type { Movement, Filters } from './types';
import dayjs from 'dayjs';

function App() {
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [movements, setMovements] = useState<Movement[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [filters, setFilters] = useState<Filters>({
    from: dayjs().subtract(30, 'days').format('YYYY-MM-DD'),
    to: dayjs().format('YYYY-MM-DD'),
    type: 'ALL',
  });

  const fetchMovements = async (page = currentPage, size = pageSize) => {
    setLoading(true);
    try {
      const params: any = {
        from: filters.from,
        to: filters.to,
        page: page,
        size: size,
      };

      if (filters.type !== 'ALL') {
        params.type = filters.type;
      }

      const response = await getMovements(params);

      const data = response.data;
      const total = response.totalCount;

      setMovements(Array.isArray(data) ? data : []);
      setTotalCount(total);
    } catch (error) {
      setMovements([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async () => {
    if (fileList.length === 0) {
      message.error('Please select a JSON file');
      return;
    }

    const uploadFile = fileList[0];
    const file = uploadFile.originFileObj || uploadFile;

    if (!file) {
      message.error('Invalid file object');
      return;
    }

    setUploading(true);

    try {
      const fileContentString = await readFileAsText(file as File);
      const sha256 = await computeSHA256(file as File);
      const result = await verifyFile(fileContentString, sha256);

      if (result.hashValid) {
        message.success('File verified successfully!');
        fetchMovements();
      } else {
        message.error('File verification failed');
      }
    } catch (error: any) {
      message.error(error.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleApplyFilters = () => {
    setCurrentPage(1);
    fetchMovements(1, pageSize);
  };

  const handlePageChange = (page: number, size: number) => {
    setCurrentPage(page);
    setPageSize(size);
    fetchMovements(page, size);
  };

  useEffect(() => {
    fetchMovements();
  }, []);

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1890ff',
        },
      }}
    >
      <div style={{ minHeight: '100vh', background: '#f0f2f5', padding: '24px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <h1 style={{ marginBottom: 24, color: '#000' }}>Inventory Movement Dashboard</h1>

          <Card style={{ marginBottom: 24 }}>
            <h2 style={{ marginBottom: 16 }}>Upload Stock Movement Data</h2>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16 }}>
              <Upload
                fileList={fileList}
                beforeUpload={(file) => {
                  if (!file.name.endsWith('.json')) {
                    message.error('Please upload a JSON file');
                    return false;
                  }
                  setFileList([file as any]);
                  return false;
                }}
                onRemove={() => {
                  setFileList([]);
                }}
                maxCount={1}
              >
                <Button icon={<UploadOutlined />}>Select JSON File</Button>
              </Upload>
              <Button type="primary" onClick={handleUpload} loading={uploading} disabled={fileList.length === 0}>
                Verify & Upload
              </Button>
            </div>
          </Card>

          <FiltersPanel
            filters={filters}
            onFiltersChange={setFilters}
            onApply={handleApplyFilters}
          />

          <MovementsTable
            data={movements}
            loading={loading}
            total={totalCount}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={handlePageChange}
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
            <MovementPieChart data={movements} />
            <TimeSeriesChart data={movements} />
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
}
export default App;
