import { useState } from "react";


const TaskTrackerPractice = () => {
    const [task, setTask] = useState('');
const [tasks, setTasks] = useState([]);

function addTask() {
    const newTask = {
    id: Date.now(),
    text: task,
    completed: false};
    if (task.trim() !== "") {
        setTasks(previousTasks => [...previousTasks, newTask]);
    } 

    setTask("")
}

function toggleTask(id) {
    setTasks(previousTasks => previousTasks.map(((task) => {
     if (task.id === id) {
        return {
            ...task,
            completed: !task.completed}
        } else {
        return task;
        }
    })))
}

function deleteTask(id) {
    setTasks(previousTasks => previousTasks.filter((task) => {
    return task.id !== id
}))}

  return (
    <form>
        <label id="task" htmlFor="task">Enter a Task:</label>
      <input id="task" value={task} onChange={(event)=>{
        setTask(event.target.value);
      }} type="text" />
       <button type="button" onClick={addTask}>Add Task</button>
      <div>These are the current tasks: {tasks.map((task) => (
        <div key={task.id}>
        <button type="button" onClick={() => {deleteTask(task.id)}}>Delete Task</button>
        <button type="button" onClick={()=> {toggleTask(task.id)}}>Toggle Task</button>
         <p>{task.text}</p>
            <p>{task.completed ? "Completed": "Pending"}</p>
        </div>
      ))}
      </div>
    </form>
  )
}

export default TaskTrackerPractice;
