import React, { useState } from 'react';
import { 
  Card, 
  Button, 
  Upload, 
  message, 
  Divider, 
  Space, 
  Typography, 
  Modal,
  Input,
  Form,
  Switch,
  Row,
  Col
} from 'antd';
import { 
  UploadOutlined, 
  DownloadOutlined, 
  DeleteOutlined, 
  SettingOutlined,
  ExclamationCircleOutlined,
  SaveOutlined
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import type { UploadProps } from 'antd';

const { Title, Text } = Typography;
const { confirm } = Modal;

const Settings: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [autoSave, setAutoSave] = useState(true);
  const [backupInterval, setBackupInterval] = useState(30);

  const exportData = () => {
    try {
      const campaignData = localStorage.getItem('campaign-data');
      const historyData = localStorage.getItem('campaign-history');
      
      const exportData = {
        campaigns: campaignData ? JSON.parse(campaignData) : null,
        history: historyData ? JSON.parse(historyData) : null,
        exportTime: new Date().toISOString(),
        version: '1.0.0'
      };

      const dataStr = JSON.stringify(exportData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `campaign-manager-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      message.success('数据导出成功');
    } catch (error) {
      console.error('导出失败:', error);
      message.error('导出失败');
    }
  };

  const uploadProps: UploadProps = {
    name: 'file',
    accept: '.json',
    beforeUpload: (file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const content = e.target?.result as string;
          const data = JSON.parse(content);
          
          if (data.campaigns) {
            localStorage.setItem('campaign-data', JSON.stringify(data.campaigns));
          }
          if (data.history) {
            localStorage.setItem('campaign-history', JSON.stringify(data.history));
          }
          
          message.success('数据导入成功，页面将刷新');
          setTimeout(() => {
            window.location.reload();
          }, 1000);
        } catch (error) {
          console.error('导入失败:', error);
          message.error('文件格式错误或数据无效');
        }
      };
      reader.readAsText(file);
      return false; // 阻止自动上传
    },
    showUploadList: false,
  };

  const clearAllData = () => {
    confirm({
      title: '确定清空所有数据吗？',
      icon: <ExclamationCircleOutlined />,
      content: '此操作将删除所有战役数据和历史记录，且无法恢复。',
      okText: '确定',
      okType: 'danger',
      cancelText: '取消',
      onOk() {
        try {
          localStorage.removeItem('campaign-data');
          localStorage.removeItem('campaign-history');
          message.success('数据清空成功，页面将刷新');
          setTimeout(() => {
            window.location.reload();
          }, 1000);
        } catch (error) {
          console.error('清空数据失败:', error);
          message.error('清空数据失败');
        }
      },
    });
  };

  const saveSettings = () => {
    try {
      const settings = {
        autoSave,
        backupInterval
      };
      localStorage.setItem('app-settings', JSON.stringify(settings));
      message.success('设置保存成功');
    } catch (error) {
      console.error('保存设置失败:', error);
      message.error('保存设置失败');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        <div className="mb-6">
          <Title level={2} className="text-gray-800 mb-2">
            <SettingOutlined className="mr-2" />
            系统设置
          </Title>
          <Text className="text-gray-600">
            管理应用设置、数据导入导出和系统配置
          </Text>
        </div>

        <Row gutter={[24, 24]}>
          {/* 数据管理 */}
          <Col xs={24} lg={12}>
            <Card 
              title="数据管理" 
              className="glass-card h-full"
              extra={<DownloadOutlined />}
            >
              <Space direction="vertical" size="large" className="w-full">
                <div>
                  <Title level={5}>导出数据</Title>
                  <Text className="text-gray-600 block mb-3">
                    导出所有战役数据和历史记录为JSON文件
                  </Text>
                  <Button 
                    type="primary" 
                    icon={<DownloadOutlined />}
                    onClick={exportData}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 border-none"
                  >
                    导出数据
                  </Button>
                </div>

                <Divider />

                <div>
                  <Title level={5}>导入数据</Title>
                  <Text className="text-gray-600 block mb-3">
                    从JSON文件导入数据（将覆盖现有数据）
                  </Text>
                  <Upload {...uploadProps}>
                    <Button icon={<UploadOutlined />}>
                      选择文件导入
                    </Button>
                  </Upload>
                </div>

                <Divider />

                <div>
                  <Title level={5} className="text-red-600">
                    危险操作
                  </Title>
                  <Text className="text-gray-600 block mb-3">
                    清空所有数据，此操作不可恢复
                  </Text>
                  <Button 
                    danger 
                    icon={<DeleteOutlined />}
                    onClick={clearAllData}
                  >
                    清空所有数据
                  </Button>
                </div>
              </Space>
            </Card>
          </Col>

          {/* 应用设置 */}
          <Col xs={24} lg={12}>
            <Card 
              title="应用设置" 
              className="glass-card h-full"
              extra={<SettingOutlined />}
            >
              <Form layout="vertical">
                <Form.Item label="自动保存">
                  <div className="flex items-center justify-between">
                    <Text className="text-gray-600">
                      自动保存数据变更
                    </Text>
                    <Switch 
                      checked={autoSave}
                      onChange={setAutoSave}
                    />
                  </div>
                </Form.Item>

                <Form.Item label="备份间隔（分钟）">
                  <Input
                    type="number"
                    value={backupInterval}
                    onChange={(e) => setBackupInterval(Number(e.target.value))}
                    min={5}
                    max={1440}
                    placeholder="输入备份间隔"
                  />
                  <Text className="text-gray-500 text-sm">
                    设置自动备份的时间间隔（5-1440分钟）
                  </Text>
                </Form.Item>

                <Form.Item>
                  <Button 
                    type="primary" 
                    icon={<SaveOutlined />}
                    onClick={saveSettings}
                    className="bg-gradient-to-r from-green-500 to-blue-500 border-none"
                  >
                    保存设置
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          </Col>

          {/* 系统信息 */}
          <Col xs={24}>
            <Card title="系统信息" className="glass-card">
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={8}>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">v1.0.0</div>
                    <div className="text-gray-600">应用版本</div>
                  </div>
                </Col>
                <Col xs={24} sm={8}>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {localStorage.getItem('campaign-data') ? 
                        JSON.parse(localStorage.getItem('campaign-data') || '{"campaigns":[]}').campaigns?.length || 0 
                        : 0
                      }
                    </div>
                    <div className="text-gray-600">战役数量</div>
                  </div>
                </Col>
                <Col xs={24} sm={8}>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">
                      {localStorage.getItem('campaign-history') ? 
                        JSON.parse(localStorage.getItem('campaign-history') || '[]').length 
                        : 0
                      }
                    </div>
                    <div className="text-gray-600">历史记录</div>
                  </div>
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>
      </motion.div>
    </div>
  );
};

export default Settings;