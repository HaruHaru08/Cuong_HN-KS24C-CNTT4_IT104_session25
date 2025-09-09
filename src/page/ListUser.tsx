// import React from 'react'
import { Card, Col, Row } from "antd";
import { Button } from "antd/es/radio";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface User {
  id: number;
  name: string;
  email: string;
  address: string;
}
export default function ListUser() {
  const [list] = useState<User[]>([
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
  ]);
  const navative = useNavigate();
  const handleClick = (user: User) => {
    navative(`/user-detail/${user.id}`, { state: user });
  };
  return (
    <>
      <Row gutter={16}>
        {list.map((item, index) => {
          return (
            <Col span={8} key={index + 1}>
              <Card variant="borderless">
                <p>Id:{item.id}</p>
                <p>UserName:{item.name}</p>
                <p>Email:{item.email}</p>
                <p>Address:{item.address}</p>
                <Button onClick={() => handleClick(item)}>Xem chi tiết</Button>
              </Card>
            </Col>
          );
        })}
      </Row>
    </>
  );
}
