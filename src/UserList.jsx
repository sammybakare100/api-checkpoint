// src/UserList.js
import React, { useEffect, useState } from "react";
import axios from "axios";

const UserList = () => {
  const [listOfUsers, setListOfUsers] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((response) => setListOfUsers(response.data))
      .catch((error) => console.error("Error fetching users:", error));
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <h1 className="flex items-center justify-center text-3xl font-bold mb-6">Henry User List</h1>
      <ul className="space-y-4">
        {listOfUsers.map((user) => (
          <li key={user.id} className="bg-gray-900 p-4 rounded shadow">
            <p className="text-3xl"><strong>Name:</strong> {user.name}</p>
            <p className="text-xl"><strong>Email:</strong> {user.email}</p>
            <p className="text-gray-500"><strong>Username:</strong> {user.username}</p>
        
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
