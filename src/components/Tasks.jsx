import { CheckIcon, ChevronRightIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


  
function Tasks(props) {

  const navigate = useNavigate();
  
  function seeDetailsClick(task){

  const query = new URLSearchParams();
  query.set("title", task.title);
  query.set("description", task.description);
  navigate(`/task?${query.toString()}`);
  }

    const [removingId, setRemovingId] = useState(null);

    function handleDeleteTask(taskId) {
        setRemovingId(taskId);
        setTimeout(() => {
            props.onDeleteTaskClick(taskId);
            setRemovingId(null);
        }   , 300); // Tempo de transição
    }
  return (
    <ul className="listaDeTarefas abaixo">
      {props.tasks.map((task) => (
        <li
        key={task.id}
        className={`item ${removingId === task.id ? "removendo" : ""}`}>
            <button onClick={() => props.onTaskClick(task.id)} className={`itemDeLista ${task.isCompleted ? "completed" : ""}`}>
                {task.isCompleted && <CheckIcon size={20} style={{marginRight: "8px"}} />}
                {task.title}
            </button>

            <button className="itemDeLista2" onClick={() => seeDetailsClick(task)}>
                <ChevronRightIcon />
            </button>

            <button 
            onClick={() => handleDeleteTask(task.id)}
            className="itemDeLista2">
                <Trash2Icon strokeWidth={1.5}/>
            </button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
