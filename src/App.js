import React from "react";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import Filters from "./Filters";

function App() {
  return (
    <div>
      <h1>Redux ToDo App</h1>
      <AddTask />
      <Filters />
      <ListTask />
    </div>
  );
}

export default App;