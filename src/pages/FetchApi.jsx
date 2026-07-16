import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Image, Spin, Typography } from 'antd';

const { Meta } = Card;
const { Title } = Typography;

function FetchApi() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products') // ดึงข้อมูลจาก API
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => console.error('Error fetching data:', error));
  }, []);

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}><Spin size="large" /></div>;
  }

  return (
    <div>
      <Title level={3} style={{ textAlign: 'center', marginBottom: '30px' }}>Products (FakeStore API)</Title>
      <Row gutter={[16, 24]}>
        {products.map((item) => (
          // Responsive: xs={24} (มือถือ 1 คอลัมน์), sm={12} (แท็บเล็ต 2 คอลัมน์), md={8} (คอมพิวเตอร์ 3 คอลัมน์)
          <Col xs={24} sm={12} md={8} key={item.id}>
            <Card
              hoverable
              cover={
                <div style={{ display: 'flex', justifyContent: 'center', padding: '20px' }}>
                  <Image width={150} height={150} src={item.image} style={{ objectFit: 'contain' }} />
                </div>
              }
              style={{ height: '100%' }}
            >
              <Meta 
                title={item.title} 
                description={`Price: $${item.price}`} 
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default FetchApi;