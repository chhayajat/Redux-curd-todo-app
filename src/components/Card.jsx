import { FaEdit, FaTrash } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { edit, remove, removeTodo } from "../features/todos/todoSlice";

const Card = ({ todo }) => {

  const dispatch = useDispatch()

  const deletTodo = (id) => {
    dispatch(removeTodo(id))
    dispatch(remove(id))
  }




  return (
    <div className="relative p-5 border  border-slate-200 rounded-md shadow-md">
      <p className="text-xs text-gray-300">id : {todo._id}</p>
      <h1 className="text-2xl font-semibold my-4">{todo.title}</h1>
      <p className="text-sm text-gray-500">{todo.description}</p>
      <div className="absolute top-4 right-4 flex space-x-4">
        <button onClick={() => dispatch(edit(todo))} className="text-yellow-500">
          <FaEdit />
        </button>
        <button onClick={() => deletTodo(todo._id)} className="text-red-500">
          <FaTrash />
        </button>
      </div>
    </div>
  );
};

export default Card;
