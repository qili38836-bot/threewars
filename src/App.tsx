import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import Dashboard from './pages/Dashboard';
import CampaignDetail from './pages/CampaignDetail';
import History from './pages/History';
import Settings from './pages/Settings';
import Navbar from './components/Navbar';

// Ant Design 主题配置
const theme = {
  token: {
    colorPrimary: '#FF6B9D',
    colorSuccess: '#48BB78',
    colorWarning: '#F6AD55',
    colorError: '#F56565',
    colorInfo: '#4299E1',
    borderRadius: 8,
    fontFamily: "'Inter', 'PingFang SC', 'Helvetica Neue', sans-serif",
  },
  components: {
    Button: {
      borderRadius: 8,
      controlHeight: 40,
    },
    Table: {
      borderRadius: 8,
      headerBg: '#f9fafb',
    },
    Card: {
      borderRadius: 16,
    },
    Modal: {
      borderRadius: 16,
    },
  },
};

function App() {
  return (
    <ConfigProvider theme={theme} locale={zhCN}>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
          <Navbar />
          <main className="page-container">
            <div className="content-container">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/campaign/:id" element={<CampaignDetail />} />
                <Route path="/history" element={<History />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </div>
          </main>
        </div>
      </Router>
    </ConfigProvider>
  );
}

export default App;