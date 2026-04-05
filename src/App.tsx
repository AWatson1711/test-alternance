import "./App.scss";
import Button from "./Components/Button/Button";
import { CircleIcon, TrashIcon } from "@phosphor-icons/react";
const App = () => {
  return (
    <div>
      App div
      <Button
        label="Clique moi"
        IconeLeft={{ icon: <TrashIcon size={20} /> }}
      />
      <button
        className="flex btn descrutive"
        onClick={() => console.log("clique")}
      >
        <div className="flex group">
          <CircleIcon size={20} />
          Clique
          <CircleIcon size={20} />
          <span className="badge">3</span>
        </div>
        <div className="addon">
          <CircleIcon size={20} />
        </div>
      </button>
    </div>
  );
};

export default App;
