import './App.css';
import Addtask from './MyComponents.js/Addtask';
import MyComponent from './MyComponents.js/Mycomponents';
import Tasklist from './MyComponents.js/Tasklist';
import { useState } from 'react';
// import Tasklist from './MyComponents.js/Tasklist';
// import Taskitem from './MyComponents.js/taskitem';
const task_array = ["gani" , "don"]
function App() {
  // const [taskarray , settaskarray] = useState([task_array]);
  const [tasks, settasks] = useState([task_array]);
  let somedata = "some value"
  //call back function
  const adddatatotask = (task)=> {
    console.log(task,"from app")
    settasks([...tasks, newtask])
  }
  return (
    <div className="App">
      <Addtask data = {somedata} getdata = {adddatatotask}/>
      <MyComponent/>
      <Tasklist taskdata = {tasks}/>
      <h1> hello</h1>
      
    </div>
  );
}

export default App;


