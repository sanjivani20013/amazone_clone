import React, { useState, useEffect } from 'react';
import axios from "axios";
import "./api.css";

const Api = () => {

  const [data, setData] = useState([]);

  useEffect(() => {
    const getUsers = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );

        setData(response.data);
      } catch (error) {
        console.log("Something went wrong", error);
      }
    };

    getUsers();
  }, []);

  return (
    <>
      <h1>Getting User Data</h1>

      <div className="card-container">
        {data.map((item) => (
          <div className="card" key={item.id}>
            <h2>{item.name}</h2>
            <p><strong>Username:</strong> {item.username}</p>
            <p><strong>Email:</strong> {item.email}</p>
            <p><strong>Phone:</strong> {item.phone}</p>
            <p><strong>Website:</strong> {item.website}</p>
            <p><strong>adress:</strong> {item.address.street}</p>
          
          </div>
        ))}
      </div>
    </>
  );
};

export default Api;
