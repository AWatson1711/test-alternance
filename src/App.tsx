import "./App.scss";
import Button from "./Components/Button/Button";
import { CircleIcon } from "@phosphor-icons/react";
const App = () => {
  return (
    <div>
      <Button
        IconeLeft={CircleIcon}
        //label="Clique"
        //IconeRight={CircleIcon}
        //count={3}
        //size="s"
        //IconeInBorder={CircleIcon}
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
