import React from "react";
import "./App.css";
// Components
import Header from "./components/Header/Header";
import UserList from "./components/UsersList/UserList";

const App = () => {
  return (
    <div className="app">
      <Header>
        <p>App de Users</p>
      </Header>
      <h1>Github Api</h1>
      <UserList />
    </div>
  );
};

export default App;
