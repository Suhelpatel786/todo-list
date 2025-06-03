const TodoListCard = ({ todo, deleteTask, updateTask }) => {
  console.log(todo);
  return (
    <div className="bg-[#F6C4B3] min-w-xs p-6 border text-l border-gray-200 rounded-lg shadow-sm">
      {/* update buttons  */}
      <div className="flex gap-2 w-full justify-end mb-1">
        <button
          className="cursor-pointer bg-white font-medium rounded-lg text-sm px-5 py-2.5"
          onClick={() => updateTask(todo)}
        >
          Edit
        </button>
        <button
          className="cursor-pointer bg-white font-medium rounded-lg text-sm px-5 py-2.5"
          onClick={() => deleteTask(todo)}
        >
          Delete
        </button>
      </div>
      <h3 className="font-bold text-l">Name: {todo?.name}</h3>
      <p>Color: {todo?.color}</p>
      <p>Category: {todo?.category}</p>
      <p>Price: {todo?.price}</p>
    </div>
  );
};

export default TodoListCard;
