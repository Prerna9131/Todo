import { useSelector } from "react-redux"
import AddForm from "./AddForm";
import { useDispatch } from "react-redux";
import { deleteTodo } from "../features/todo/todoSlice";

export default function Todo() {
    const todos = useSelector((state) => state.todos);
    console.log(todos);
    const dispacth = useDispatch();

    const clickHandler = (id) => {
        console.log("delete", id);
        dispacth(deleteTodo(id));

    };
    return (
        <>
        <AddForm />
          <h2>Todo list App</h2>
          <ul>
            {todos.map((todo) => (
            <li key={todo.id}>{todo.task} <button onClick={() => clickHandler(todo.id)}>Delete</button></li>
            ))}
          </ul>
        </>
    );
}