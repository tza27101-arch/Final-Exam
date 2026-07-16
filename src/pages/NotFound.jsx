import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Result, Typography } from 'antd';

const { Title, Text } = Typography;

function NotFound() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(7);

  useEffect(() => {
    // อัปเดตตัวเลขทุกๆ 1 วินาที
    const interval = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    // ทำการ Redirect เมื่อครบ 7 วินาที
    const timeout = setTimeout(() => {
      navigate('/');
    }, 7000);

    // Cleanup function เพื่อเคลียร์ Timer เมื่อ Component ถอดออก
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [navigate]);

  return (
    <div style={{ marginTop: '50px' }}>
      <Result
        status="404"
        title={<Title level={1}>404</Title>}
        subTitle={<Title level={3} style={{ color: '#ff4d4f' }}>Page not found 404</Title>}
        extra={<Text style={{ fontSize: '16px' }}>กำลังเปลี่ยนเส้นทางไปหน้า Home ในอีก {countdown} วินาที...</Text>}
      />
    </div>
  );
}

export default NotFound;