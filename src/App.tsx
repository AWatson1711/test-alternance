import "./App.scss";
import Button from "./Components/Button/Button";
import { CircleIcon } from "@phosphor-icons/react";
const App = () => {
  return (
    <div className="modal">
      <Button
        IconeLeft={CircleIcon}
        label="Clique"
        IconeRight={CircleIcon}
        count={3}
        size="s"
        IconeInBorder={CircleIcon}
      />
    </div>
  );
};

export default App;
