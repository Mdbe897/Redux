import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/actions";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(task.description);

  return (
    <div>
      {edit ? (
        <>
          <input value={text} onChange={(e) => setText(e.target.value)} />
          <button
            onClick={() => {
              dispatch(editTask(task.id, text));
              setEdit(false);
            }}
          >
            Save
          </button>
        </>
      ) : (
        <>
          <span
            style={{
              textDecoration: task.isDone ? "line-through" : "none",
            }}
          >
            {task.description}
          </span>
          <button onClick={() => dispatch(toggleTask(task.id))}>
            Done
          </button>
          <button onClick={() => setEdit(true)}>Edit</button>
        </>
      )}
    </div>
  );
};

export default Task;