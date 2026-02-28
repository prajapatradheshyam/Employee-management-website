import React from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import FailedTask from "./FailedTask";
import CompleteTask from "./CompleteTask";

const TaskList = ({ data }) => {  
  return (
    <div
      id="Tasklist"
      className="h-[56%] text-[#212121]  flex items-center flex-nowrap justify-start gap-5  w-full overflow-x-auto  py-4 mt-10 ">
      {data.tasks.map((el, idx) => {
        if (el.active) {
          return <AcceptTask key={idx} employeeData={data} data={el} />;
        }

        if (el.newTask) {
          return <NewTask key={idx} employeeData={data} data={el} />;
        }

        if (el.completed) {
          return <CompleteTask key={idx} employeeData={data} data={el} />;
        }

        if (el.failed) {
          return <FailedTask key={idx} employeeData={data} data={el} />;
        }
      })}
    </div>
  );
};

export default TaskList;
