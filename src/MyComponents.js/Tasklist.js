// import Taskitem from "./Taskitem";
import Taskitem from "./Taskitem";

const Tasklist = (props) => {
  return (
    <div>
      {props.taskdata.map((item, index) => (
        <Taskitem key={index} task={item} />
      ))}
    </div>
  );
};


export default Tasklist;