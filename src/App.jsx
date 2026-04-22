import Miamigo from "./Components/Miamigo.jsx";
import './App.css';

function App() {
  const amigo = "mi amigo";
  return (
    <>
      <Miamigo amigoProps={amigo}></Miamigo>
    </>
  );
}

export default App;
