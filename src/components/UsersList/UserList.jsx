import React, { useState, useEffect, use } from "react";
import axios from "axios";
import CardUser from "../CardUser/CardUser";
import Spinner from "../Spinner/Spinner";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import "./UsersList.css";
// useEffect = useEffect((callback) => {}, [arraDependencies])
//custom hook
import { useFetch } from "../../hooks/useFetch";

const UserList = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const { users, loading, error } = useFetch(apiUrl);

  if (loading) return <Spinner />;

  if (error) return <ErrorMessage error={error} />;

  return (
    <div className="grid">
      {users.map((user) => {
        return <CardUser key={user.id} data={user} />;
      })}
    </div>
  );
};

export default UserList;
