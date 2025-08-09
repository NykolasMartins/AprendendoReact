import { ChevronLeftIcon } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function TaskPage() {
    const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const description = searchParams.get("description");
  return (
    <div className="App">

      <div className="container cxDetails">

        <div className="containerTitle">
          <button className="itemDeLista2 botaoSair" onClick={() => navigate(-1)}> <ChevronLeftIcon /> </button>
          <h1 className="title">Detalhes da Tarefa</h1>
        </div>

        <div className="listaDeTarefas">
          <h2>{title}</h2>
          <p>{description}</p>
        </div>

      </div>

    </div>
  );
}

export default TaskPage;
