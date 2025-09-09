// import React from 'react'
import { Button, Form, Input, message, type FormProps } from "antd";
import { NavLink, useNavigate } from "react-router-dom";

type FieldType = {
  id: number;
  email?: string;
  password?: string;
};
export default function Login() {
  const navigate = useNavigate();
  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    const save = localStorage.getItem("listUser");
    const cloneUser = save ? JSON.parse(save) : [];
    const check = cloneUser.find(
      (item: FieldType) =>
        item.email === values.email && item.password === values.password
    );
    if (check) {
      navigate(`/home-page-user/${check.id}`);
    } else {
      message.error("Email hoặc Mật khẩu sai");
    }
  };
  return (
    <>
      <div className="flex justify-center items-center ">
        <div className="border w-[500px] flex flex-col gap-2.5">
          <div className="text-center text-[42px]">
            <h1>Login account</h1>
          </div>
          <div className="w-[500px] flex flex-col justify-center">
            <Form
              name="basic"
              labelCol={{ span: 8 }}
              wrapperCol={{ span: 16 }}
              style={{ maxWidth: 600 }}
              initialValues={{ remember: true }}
              autoComplete="off"
              layout="vertical"
              onFinish={onFinish}
            >
              <Form.Item<FieldType>
                label="Your Email"
                name="email"
                rules={[
                  { required: true, message: "Please input your email!" },
                ]}
                style={{ marginLeft: "80px" }}
              >
                <Input
                  placeholder="name@company.com"
                  style={{ width: "350px" }}
                />
              </Form.Item>
              <Form.Item<FieldType>
                label="Password"
                name="password"
                rules={[
                  { required: true, message: "Please input your password!" },
                ]}
                style={{ marginLeft: "80px" }}
              >
                <Input.Password
                  placeholder="********"
                  style={{ width: "350px" }}
                />
              </Form.Item>
              <Form.Item
                label={null}
                style={{
                  marginLeft: "15px",
                }}
              >
                <Button type="primary" htmlType="submit">
                  Login an account
                </Button>
              </Form.Item>
              <div className="text-[#b5b8b6] text-center mb-6">
                Already have an account?
                <NavLink to={"/register"} style={{ color: "#6e7a8b" }}>
                  Register here
                </NavLink>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </>
  );
}
