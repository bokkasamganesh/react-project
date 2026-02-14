const Taskitem = (props) => {

  const handlebuttonclick = () => {
    console.log("Delete clicked");
  };

  return (
    <div>
      <h3>{props.task}</h3>
      <button onClick={handlebuttonclick}>Delete</button>
    </div>
  );
};

export default Taskitem;