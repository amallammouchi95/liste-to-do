import React, { use, useState } from 'react'
import { useSelector } from 'react-redux'

import Todoitem from './Todoitem';
import Addtodo from './Addtodo';
import { Button } from 'react-bootstrap';

const Todoliste= () => {
    
   const todos = useSelector(state => state.todo.todoliste);
   console.log(todos);
   
    
    const [showdone, setshowdone] = useState(false);
  return (
    <div className='todo-liste'>
      <Addtodo /> 
      <Button onClick={() => setshowdone(! showdone)}>
        {showdone ? "show undone" : "show done"}
      </Button>
        {todos
        .filter((todo) => todo.isDone === showdone)
        .map((todo) =>(
         
            <Todoitem todo={todo} />
        ))}
      
    </div>
  )
}

export default Todoliste;

