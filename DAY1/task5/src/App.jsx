import "./App.css";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Footer from "./components/Footer";


function App() {
  return (
    <div className="app">
    <Header/>
    <TaskForm/>
    <TaskList/>
    <Footer/>

      </div>
      );
    }
  export default App;