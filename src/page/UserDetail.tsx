// import React from 'react'

import { useNavigate, useParams } from "react-router-dom";
import { Button, Card, Col, Row } from "antd";

const list = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    email: "nva@gmail.com",
    address: "Hà Nội",
  },
  {
    id: 2,
    name: "Nguyễn Văn B",
    email: "nvb@gmail.com",
    address: "Hà Nam",
  },
  {
    id: 3,
    name: "Nguyễn Văn C",
    email: "nvc@gmail.com",
    address: "Ninh Bình",
  },
];
export default function UserDetail() {
  const { id } = useParams();
  const navative = useNavigate();
  const user = list.find((item) => item.id === Number(id));
  const handleClick = () => {
    navative(`/list-user`);
  };
  if (!user) {
    return <p>ID không tồn tại</p>;
  }
  return (
    <div>
      <Row gutter={16}>
        <Col span={8}>
          <Card variant="borderless">
            <p>Id:{user.id}</p>
            <p>UserName:{user.name}</p>
            <p>Email:{user.email}</p>
            <p>Address:{user.address}</p>
            <Button onClick={handleClick}>Quay lại</Button>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
