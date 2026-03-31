import React from "react";
import { useDispatch } from "react-redux";
import { filterTask } from "./redux/actions";

const Filters = () => {
  const dispatch = useDispatch();

  return (
    <div>
      <button onClick={() => dispatch(filterTask("ALL"))}>All</button>
      <button onClick={() => dispatch(filterTask("DONE"))}>Done</button>
      <button onClick={() => dispatch(filterTask("NOT_DONE"))}>
        Not Done
      </button>
    </div>
  );
};

export default Filters;