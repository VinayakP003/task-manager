import React from "react";
import styles from "../Register/RegisterForm.module.css";
import NoteIcon from "../../UI/icons/NoteIcon";

interface FormWrapperProps {
  title: string;
  children: React.ReactNode;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

function FormWrapper({ title, children, handleSubmit }: FormWrapperProps) {
  return (
    <div className="border-0 p-12 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 rounded-3xl shadow-2xl backdrop-blur-xl">
      <NoteIcon className=""/>
      <h2 className="mb-12 text-3xl font-bold text-white text-center">{title}</h2>
      <form className="flex flex-col gap-12" onSubmit={handleSubmit}>
        {children}
        <button className={styles.button} type="submit">
          {title}
        </button>
      </form>
    </div>
  );
}

export default FormWrapper;
