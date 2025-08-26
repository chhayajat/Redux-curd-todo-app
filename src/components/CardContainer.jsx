import React, { useEffect } from "react";
import Card from "./Card";
import { useDispatch, useSelector } from "react-redux";
import { getTodos } from "../features/todos/todoSlice";

const CardContainer = () => {

  const { isLoading, allTodos, isError } = useSelector(state => state.todos)

  const dispatch = useDispatch()


  useEffect(() => {
    dispatch(getTodos())
  }, [])


  if (isError) {
    return (
      <h1 className="text-center text-2xl text-red-400 my-4 font-bold">Something Went Wrong...</h1>
    )
  }

  if (isLoading) {
    return (
      <h1 className="text-center text-4xl text-gray-400 my-4 font-bold">Loading...</h1>
    )
  }


  if (allTodos.length === 0) {
    return (
      <h1 className="text-center text-4xl text-emerald-200 my-4 font-bold">No Todos Yet.</h1>
    )
  }

  return (
    <div className="border border-gray-200 p-5 rounded-md grid grid-cols-1 md:grid-cols-3 gap-4">
      {
        allTodos.map(todo => {
          return (
            <Card key={todo._id} todo={todo} />
          )
        })
      }
    </div>
  );
};

export default CardContainer;
