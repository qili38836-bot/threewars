import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from 'antd';
import { HomeOutlined, HistoryOutlined, SettingOutlined } from '@ant-design/icons';

const Navbar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    {
      key: '/',
      label: '首页',
      icon: <HomeOutlined />,
      path: '/',
    },
    {
      key: '/history',
      label: '历史版本',
      icon: <HistoryOutlined />,
      path: '/history',
    },
    {
      key: '/settings',
      label: '数据管理',
      icon: <SettingOutlined />,
      path: '/settings',
    },
  ];

  return (
    <nav className="navbar sticky top-0 z-50">
      <div className="content-container">
        <div className="flex items-center justify-between h-16">
          {/* Logo 和标题 */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">51</span>
              </div>
              <h1 className="text-xl font-bold text-gradient">
                三大战役管理看板
              </h1>
            </div>
          </div>

          {/* 导航菜单 */}
          <div className="flex items-center space-x-2">
            {navItems.map((item) => (
              <Link key={item.key} to={item.path}>
                <Button
                  type={location.pathname === item.path ? 'primary' : 'text'}
                  icon={item.icon}
                  className={`flex items-center space-x-1 ${
                    location.pathname === item.path
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600'
                      : 'hover:bg-primary-50'
                  }`}
                >
                  {item.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;