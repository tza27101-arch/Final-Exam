import React from 'react';
import { Form, InputNumber, Row, Col, Typography, Card } from 'antd';

const { Title } = Typography;

function Calculate({ weight, setWeight, height, setHeight, result, setResult }) {
  
  // 8. เขียนโปรแกรมคำนวณดัชนีมวลกาย
  const calculateBMI = (w, h) => {
    if (w > 0 && h > 0) {
      const hInMeters = h / 100; // แปลงส่วนสูงเป็นเมตร
      const bmi = w / (hInMeters * hInMeters);
      setResult(bmi.toFixed(2)); // ทศนิยม 2 ตำแหน่ง
    } else {
      setResult(0);
    }
  };

  const onWeightChange = (val) => {
    const w = val || 0;
    setWeight(w);
    calculateBMI(w, height);
  };

  const onHeightChange = (val) => {
    const h = val || 0;
    setHeight(h);
    calculateBMI(weight, h);
  };

  return (
    <Card style={{ maxWidth: '600px', margin: '0 auto', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      <Title level={3} style={{ textAlign: 'center' }}>Calculate Body Mass Index - BMI</Title>
      
      <Form layout="vertical" style={{ marginTop: '30px' }}>
        {/* 11. ทำให้เป็น Responsive ด้วย Row/Col */}
        <Row gutter={24}>
          <Col xs={24} sm={12}>
            <Form.Item label="Weight (น้ำหนัก กก.)">
              <InputNumber 
                style={{ width: '100%' }} 
                min={0} 
                value={weight} 
                onChange={onWeightChange} 
                placeholder="กรอกน้ำหนัก"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item label="Height (ส่วนสูง ซม.)">
              <InputNumber 
                style={{ width: '100%' }} 
                min={0} 
                value={height} 
                onChange={onHeightChange} 
                placeholder="กรอกส่วนสูง"
              />
            </Form.Item>
          </Col>
        </Row>
      </Form>
      
      <div style={{ textAlign: 'center', marginTop: '20px', padding: '15px', background: '#e6f7ff', borderRadius: '8px' }}>
        <Title level={4} style={{ margin: 0, color: '#1890ff' }}>
          BMI : {result}
        </Title>
      </div>
    </Card>
  );
}

export default Calculate;