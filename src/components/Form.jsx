import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, updateTodo } from "../features/todos/todoSlice";

const Form = () => {

  const { edit } = useSelector(state => state.todos)


  const dispatch = useDispatch()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")


  const handleSubmit = (e) => {
    e.preventDefault()

    !edit.isEdit ?
      dispatch(addTodo({ title, description })) :
      dispatch(updateTodo({ _id: edit.todo._id, title, description }))

    setTitle("")
    setDescription("")


  }


  useEffect(() => {

    setTitle(edit.todo.title)
    setDescription(edit.todo.description)

  }, [edit])



  return (
    <div className="p-5">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="border w-full my-2 p-2 rounded-md"
          placeholder="Enter Title"
        />
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="border w-full my-2 p-2 rounded-md"
          placeholder="Enter Description"
        ></textarea>
        <button className="bg-teal-500 w-full py-2 rounded-md text-white font-bold hover:bg-teal-600 duration-200">
          Save
        </button>
      </form>
    </div>
  );
};

export default Form;
