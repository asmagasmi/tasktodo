import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask, deleteTask } from "../redux/taskSlice";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  const handleEdit = () => {
    if (isEditing && newDesc.trim()) {
      dispatch(editTask({ id: task.id, newDesc }));
    }
    setIsEditing(!isEditing);
  };

  return (
    <div className="task">
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />
      {isEditing ? (
        <input
          className="edit-input"
          value={newDesc}
          onChange={(e) => setNewDesc(e.target.value)}
        />
      ) : (
        <span className={task.isDone ? "done" : ""}>{task.description}</span>
      )}
      <button className="btn-edit" onClick={handleEdit}>
        {isEditing ? "Save" : "Edit"}
      </button>
      <button className="btn-delete" onClick={() => dispatch(deleteTask(task.id))}>
        Delete
      </button>
    </div>
  );
};

export default Task;

