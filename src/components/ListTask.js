import React from "react";
import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { setFilter } from "../redux/taskSlice";

const ListTask = () => {
  const { list, filter } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const filteredTasks = list.filter((t) => {
    if (filter === "done") return t.isDone;
    if (filter === "notDone") return !t.isDone;
    return true;
  });

  return (
    <div>
      <div className="filter-buttons">
        <button onClick={() => dispatch(setFilter("all"))}>All</button>
        <button onClick={() => dispatch(setFilter("done"))}>Done</button>
        <button onClick={() => dispatch(setFilter("notDone"))}>Not Done</button>
      </div>
      <div className="tasks-list">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => <Task key={task.id} task={task} />)
        ) : (
          <p className="empty">No tasks to show</p>
        )}
      </div>
    </div>
  );
};

export default ListTask;

