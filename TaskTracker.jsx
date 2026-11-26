import { useState } from "react";

const TaskTracker = () => {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);
    function addTask() {
        if (task.trim() !== "") {
              const newTask = {
  id: Date.now(),
  text: task,
  completed: false
};
           setTasks(previousTasks => [...previousTasks, newTask])
            setTask("")
        }
    }
    function toggleTask(id) { 
        setTasks(previousTasks => previousTasks.map((task) => {
            if (id === task.id) {
                return  {...task,
                    completed: !task.completed};
            } else {
                return task;
            }
            
        })
    );
    };

   function deleteTask(id) {
    setTasks(previousTasks => 
        previousTasks.filter((task) => {
            return task.id !== id
        })
    );
}
  return (
    <div>
         {tasks.map((task) => (
        <div key={task.id}>
        <p>{task.text}</p>
        <p>{task.completed ? "Completed" : "Pending"}</p>
        <button onClick={() => toggleTask(task.id)}>Toggle Status</button>
        <button onClick={() => deleteTask(task.id)}>
        Delete
        </button>
        </div>
         ))}
      <label htmlFor="task"></label>
      <input value={task} onChange={(event) => {
        setTask(event.target.value)
      }} id="task" type="text" />
       
      <button onClick={addTask}>Add Task</button>
      <div>
        <p>Total task: {tasks.length}</p>
        <p>Completed tasks: {tasks.filter((task)=> {
            return task.completed
        }).length}</p>
        <p>Pending: {tasks.filter((task)=> {
            return !task.completed
        }).length}</p>
      </div>
    </div>
  )
}

export default TaskTracker
