import React, { useEffect } from "react";
import { useState } from "react";
import { CiFlag1 } from "react-icons/ci";
import PriorityOptions from "./PriorityOptions";
import StatusOptions from "./StatusOptions";
import { useDispatch } from "react-redux";
import { Task, TaskData } from "../../../types/task";
import {
  addTaskAsync,
  fetchTasks,
  updateTaskAsync,
} from "../../../redux/taskSlice";
import { useAppDispatch } from "../../../hooks/dispatcHook";

interface AddTaskFormProps {
  closeForm: () => void;
  editTask?: Task | null;
}
function AddTaskForm({ closeForm, editTask }: AddTaskFormProps) {
  // states
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [selectedPriority, setSelectedPriority] = useState<string>("low");
  const [selectedStatus, setSelectedStatus] = useState<string>("pending");
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setDescription(editTask.description);
      setSelectedPriority(editTask.priority);
      setSelectedStatus(editTask.status);
    }
  }, [editTask]);

  //  EVENT HANDLERS
  function taskHandler(e: React.ChangeEvent<HTMLInputElement>) {
    setTitle(e.target.value);
  }
  function descriptionHanlder(e: React.ChangeEvent<HTMLInputElement>) {
    setDescription(e.target.value);
  }

  const handleStatusChange = (status: string) => {
    setSelectedStatus(status);
  };
  function handlePrioritySelect(priority: string) {
    setSelectedPriority(priority);
  }
  ///////////////////
  async function handleSubmit(e: React.ChangeEvent<HTMLFormElement>) {
    e.preventDefault();
    const taskData: Partial<Task> = {
      title,
      description,
      status: selectedStatus,
      priority: selectedPriority,
    };
    try {
      if (editTask) {
        await dispatch(
          updateTaskAsync({ ...taskData, _id: editTask._id } as Task),
        );
      } else {
        await dispatch(addTaskAsync(taskData)).unwrap();
        dispatch(fetchTasks());
      }
    } catch (error: any) {
      console.error(error.message || error);
    }

    closeForm();
  }

  //  JSX
  return (
    <div className="rounded-3xl shadow-2xl backdrop-blur-xl">
      <form
        className="flex flex-col gap-6 rounded-3xl bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8 border border-white/20"
        onSubmit={handleSubmit}
      >
        {/* task name */}
        <input
          className="border-2 border-transparent bg-white/90 backdrop-blur-sm rounded-2xl p-4 font-bold text-gray-800 outline-none focus:border-teal-400 focus:bg-white transition-all duration-300 focus:transform focus:scale-105"
          placeholder="Task name"
          required
          value={title}
          onChange={taskHandler}
        />
        {/* description */}
        <input
          className="border-2 border-transparent bg-white/90 backdrop-blur-sm rounded-2xl p-4 text-lg text-gray-800 outline-none focus:border-teal-400 focus:bg-white transition-all duration-300 focus:transform focus:scale-105"
          placeholder="Description"
          required
          value={description}
          onChange={descriptionHanlder}
        />
        {/* OPTIONS */}
        <div className="options flex gap-6 border-b border-white/20 pb-4">
          <div className="options">
            <PriorityOptions onSelect={handlePrioritySelect} />
          </div>
          <div className="options">
            <StatusOptions
              selectedStatus={selectedStatus}
              onStatusChange={handleStatusChange}
            />
          </div>
        </div>

        <div className="flex justify-end gap-4 pt-4">
          <button
            type="button"
            className="rounded-xl bg-white/20 backdrop-blur-sm px-6 py-3 font-semibold text-white hover:bg-white/30 transition-all duration-300 border border-white/20"
            onClick={closeForm}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={`rounded-xl px-6 py-3 font-semibold text-white transition-all duration-300 ${
              title && description
                ? "bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                : "bg-gray-500 cursor-not-allowed"
            }`}
          >
            {editTask ? "Update Task" : "Add Task"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddTaskForm;
