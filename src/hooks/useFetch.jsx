import React, { useState, useEffect } from "react";
import axios from "axios";

export const useFetch = (apiUrl) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApiUsers = async () => {
      try {
        setLoading(true);
        const { data } = await axios(apiUrl);
        setUsers(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setTimeout(() => {
          setLoading(false);
        }, 1500);
      }
    };
    // invoke async call function
    fetchApiUsers();
  }, []);

  return {
    users,
    loading,
    error,
  };
};
