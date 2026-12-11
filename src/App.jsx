import Home from "./pages/Home";
import useSmoothScroll from "./hooks/useSmoothScroll";
import "./App.css";

function App() {
  useSmoothScroll();

  return (
    <div className="app">
      <Home />
    </div>
  );
}

export default App;