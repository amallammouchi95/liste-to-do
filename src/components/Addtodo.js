import React, { useState } from 'react'
import { useIsRTL } from 'react-bootstrap/esm/ThemeProvider'
import { useDispatch, useSelector } from 'react-redux'
import { addtask } from '../redux/todoslice/Todoslice'

const Addtodo = () => {

   const dispatch = useDispatch()

  const [task, setTask] = useState({
    id: Math.random(),
    title: "",
    description: "",
    isDone: false,
  });
  return (
    <div className='add-task'>
      <input type='text'  placeholder='Enter task title' on onChange={(e)=> {
        setTask({...task,title:e.target.value})
        }}
        />
      <input type='text'  placeholder='Enter task description' on onChange={(e)=> {
        setTask({...task,description:e.target.value})
        }}
        />
      <button
      onClick={() =>dispatch(addtask(task))}>
        Add new task</button>
    </div>
  )
}

export default Addtodo

