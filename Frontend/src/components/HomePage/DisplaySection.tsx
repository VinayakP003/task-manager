import React from "react";
import { useState, useEffect } from "react";
import { FaPlusCircle } from "react-icons/fa";
import AddTaskForm from "./TaskForm/AddTaskForm";
import TaskTable from "../Tasks/TaskTable";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../redux/store";
import { Task } from "../../types/task";
import { RegisterFormProvider } from "../../contexts/RegisterFormContext";
import { addTaskAsync, fetchTasks } from "../../redux/taskSlice";
function DisplaySection() {
  const [showTaskForm, setShowTaskForm] = useState<boolean>(false);
  const { tasks, loading, error } = useSelector(
    (state: RootState) => state.tasks,
  );
  const dispatch: AppDispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  function toggleTaskForm() {
    setShowTaskForm(!showTaskForm);
  }

  function formCloseHanlder() {
    setShowTaskForm(!showTaskForm);
  }

  return (
    <div className="h-full relative w-full p-8 pt-20">
      <div className="tasks flex flex-col">
        <div className="mb-8">
          <button
            className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold rounded-2xl hover:from-teal-600 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            onClick={toggleTaskForm}
          >
            <FaPlusCircle className="text-lg" />
            Add New Task
          </button>
        </div>
        <div
          className={`absolute left-[25%] z-50 w-1/2 ${showTaskForm ? "block" : "hidden"}`}
        >
          <RegisterFormProvider>
            <AddTaskForm
              closeForm={formCloseHanlder}
            />
          </RegisterFormProvider>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/20 shadow-2xl">
          <TaskTable tasks={tasks} />
        </div>
      </div>
    </div>
  );
}

export default DisplaySection;
