import React from 'react';
import { Typography } from 'antd';
// Import katex และ CSS แบบธรรมดา
import katex from 'katex';
import 'katex/dist/katex.min.css';

const { Title, Text } = Typography;

function Home() {
  // สร้างตัวแปรเก็บสมการ LaTeX
  const formula = "\\text{ดัชนีมวลกาย} = \\frac{\\text{น้ำหนัก}}{(\\text{ส่วนสูง}/100)^2}";
  
  // แปลงสมการเป็น HTML string
  const katexHtml = katex.renderToString(formula, {
    throwOnError: false,
    displayMode: true, // แสดงผลแบบจัดกึ่งกลาง
  });

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <Title level={2}>การคำนวณดัชนีมวลกาย</Title>
      <Text style={{ fontSize: '18px' }}>สูตรมีดังนี้</Text>
      
      {/* ใช้ dangerouslySetInnerHTML เพื่อเรนเดอร์ HTML ที่ได้จาก KaTeX */}
      <div 
        style={{ marginTop: '20px', fontSize: '20px', padding: '20px', background: '#f5f5f5', borderRadius: '8px', display: 'inline-block' }}
        dangerouslySetInnerHTML={{ __html: katexHtml }}
      />
    </div>
  );
}

export default Home;