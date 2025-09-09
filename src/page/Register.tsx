// import React from 'react'
import { Button, Form, Input, message, type FormProps } from "antd";
import { NavLink, useNavigate } from "react-router-dom";

type FieldType = {
  email?: string;
  password?: string;
  confirmPassword?: string;
};
export default function Register() {
  const navigate = useNavigate();
  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    const save = localStorage.getItem("listUser");
    const cloneUser = save ? JSON.parse(save) : [];
    const isExist = cloneUser.find(
      (item: FieldType) => item.email === values.email
    );
    if (!values.email || !values.password || !values.confirmPassword) {
      message.error("Vui lòng nhập đầy đủ thông tin");
      return;
    } else if (isExist) {
      message.error("Email đã tồn tại");
    } else if (values.confirmPassword !== values.password) {
      message.error("Mật Khẩu xác Nhận sai");
    } else {
      const newUser = {
        id: cloneUser.length + 1,
        email: values.email,
        password: values.password,
      };
      const update = [...cloneUser, newUser];
      localStorage.setItem("listUser", JSON.stringify(update));
      navigate("/login");
    }
  };
  return (
    <>
      <div className="flex justify-center items-center ">
        <div className="border w-[500px] flex flex-col gap-2.5">
          <div className="text-center text-[42px]">
            <h1>Create account</h1>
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
              <Form.Item<FieldType>
                label="Confirm Password"
                name="confirmPassword"
                rules={[
                  {
                    required: true,
                    message: "Please input your confirm password!",
                  },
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
                  Create an account
                </Button>
              </Form.Item>
              <div className="text-[#b5b8b6] text-center mb-6">
                Already have an account?
                <NavLink to={"/login"} style={{ color: "#6e7a8b" }}>
                  Login here
                </NavLink>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </>
  );
}
