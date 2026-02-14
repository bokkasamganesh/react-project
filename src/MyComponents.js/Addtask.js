import { useState } from "react";
// import App from "../App";
const Addtask = (props) => {
    //hooks 
    console.log(props.data, "from add task")
    const[task, settask] = useState('react') //vvvvvvv imp
        // let task = "react"
    const handlebuttonclick = (e) => {
        e.preventDefault();
        // props.getdata(task)
        
    }
    const handleinputchange = (e) => {
    console.log(e.target.value);
    settask(e.target.value)
    }
    
return(
    <center>
    <form>
        
        <input
        type="text"
        placeholder="Add a new task"
        onChange={handleinputchange}
        />
        <button onClick={handlebuttonclick}>
            add task
        </button>
        <h1>{task}</h1>
    </form>
    </center>
)
}

export default Addtask;
