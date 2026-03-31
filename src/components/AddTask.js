import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/actions";

const AddTask = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    const newTask = {
      id: Date.now(),
      description: text,
      isDone: false,
    };
    dispatch(addTask(newTask));
    setText("");
  };

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add task"
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default AddTask;