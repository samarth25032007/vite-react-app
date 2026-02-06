import { useState } from "react";
import './index.css';

function App(){
  const[task,setTask]=useState("");
  const[tasks,setTasks]=useState([]);

  const addTask=()=>{
    if(task.trim()=="") return;
    setTasks([...tasks,task]);
    setTask("");

  }
  const deleteTask=(index)=>{
    setTasks(tasks.filter((_,i)=>i!==index));
    setTask("");
  }

  return(
    <div style={{display:"flex",
       flexDirection: "column",
       minHeight: "100vh",
                  textAlign:"center",
                  alignItems:"center",
                  
                  
                  
                  
                   
    }}>
      <div style={{display:"inline-block",border:"5px inset green",padding:"20px",borderRadius:"10px",background:"linear-gradient(45deg, red, orange)"}}>
      <h1>Add Task List</h1>

      <input className="sks" 
      
      
        type="text" 
        
        value={task}
        onChange={(e)=>setTask(e.target.value)}/><br></br><br></br>

      <button  className="sks"   style={{borderRadius:"5px"}} onClick={()=>addTask()} >Add</button>
    
      {tasks.length>0 && (
        <div>
      
        <ul style={{listStyleType:"none"}}>

        
          <h2><u>Task List</u></h2>
          {tasks.map((t,index)=>(
          <li key={index}>
          {t}
          <button  className="sks" style={{borderRadius:"5px",margin:"0px 0px 5px 20px"}} onClick={()=>deleteTask(index)} >delete</button>
          </li>
            
        ))}
      </ul>
      </div>
      )}
      </div>
    </div>
  );
}
export default App;