import React, { useRef } from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
export default function Tasks({ user }) {
  const [tasks, setTasks] = useState([])
  const [txt, settxt] = useState("")

  const id = useRef(1)

  useEffect(() => {
    fetchTasks();
  }, [])


  const fetchTasks = async () => {
    try {
      if (user === "") return;
      const res = await axios.get(`http://localhost:5000/getTasks/${user}`);
      console.log(user);

      const allTasks = res.data;
      const today = new Date().toDateString();

      const updatedTasks = allTasks.map(task => {
        if (task.type === "daily") {
          const last = new Date(task.lastCompleted).toDateString();

          if (last !== today) {
            task.done = false;
          }
        }
        return task;
      });

      const sortedTasks = updatedTasks.sort((a, b) => a.done - b.done);
      setTasks([...sortedTasks]);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };


  const addtask = async (e) => {
    e.preventDefault();
    if (user === "") return alert('login to continue')
    if (!txt) return alert("Enter a tasks to add to list")
    const date = new Date().toDateString();
    const newTask = { username: user, text: txt, done: false, type: "daily", lastCompleted: null, createdAt: date };
    const res = await axios.post("http://localhost:5000/addTask", newTask)
    settxt("");
    fetchTasks();
  }

  const toggleTask = async (id) => {
    setTasks(prev => {
      const updated = prev.map(task =>
        task._id === id ? { ...task, done: !task.done } : task
      );

      return [...updated].sort((a, b) => a.done - b.done);
    });
    try {
      const val = await axios.put(`http://localhost:5000/tasks/${id}/toggle`);
    } catch (err) {
      console.log(err);
      setTasks(prev =>
        prev.map(task =>
          task._id === id ? { ...task, done: !task.done } : task
        )
      );
    }
  }


  const delete_task = async (id) => {
    const val = await axios.delete(`http://localhost:5000/tasks/${id}/delete`)
    fetchTasks();
  }
  return (
    <>
      <div className='tasksbox'>
        <p id="header">
          {(user === "login") ? "" : user+"'s"} habits
        </p>

        <div className='scrollarea'>
          {tasks.map((t) => (
            <div key={t._id} className='singletask'>
              <div id='tasknameflex'>
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => toggleTask(t._id)}
                />
                <p id={t.done ? "completed" : ""}>{t.text}</p>
              </div>
              <button onClick={() => delete_task(t._id)}>remove</button>
            </div>
          ))}
        </div>

        <div className='inputbox'>
          <form onSubmit={addtask}>
            <input
              type="text"
              value={txt}
              onChange={(e) => settxt(e.target.value)}
            />
            <button type="submit">Add task</button>
          </form>
        </div>
      </div>
    </>
  )
}
