import { useState } from "react";


function AddTasks(props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="listaDeTarefas add-tasks">
      <input
        type="text"
        placeholder="Digite o Título da Tarefa"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <input
        type="text"
        placeholder="Digite a Descrição da Tarefa"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <button
        onClick={() => {
            if (!title || !description) {
                return alert("Por favor, preencha todos os campos.");
            }
          props.onAddTaskSubmit(title, description);
            setTitle("");
            setDescription("");
        }}
        className="adcionar"
      >
        Adcionar
      </button>
    </div>
  );
}

export default AddTasks;
