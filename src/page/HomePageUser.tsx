// import React from 'react'

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function HomePageUser() {
  const { id } = useParams();
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    const save = localStorage.getItem("listUser");
    const cloneUser = save ? JSON.parse(save) : [];
    const information = cloneUser.find((item: any) => item.id === Number(id));
    setUser(information);
  }, [id]);
  return (
    <div>
      <h1>Home Page</h1>
      {user ? <p>Email: {user.email}</p> : ""}
    </div>
  );
}
