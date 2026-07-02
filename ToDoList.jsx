import {useState} from "react";
import { v1 as uuidv1 } from 'uuid';
import "./ToDoList.css";


export default function ToDoList(){
    let [todos,settodos] = useState([{task:"make coffee", id:uuidv1(), isdone:false }]); 
    let [newtodos, setnewtodos] =useState("");

    function addtodo(){
        settodos([...todos, {task:newtodos, id:uuidv1(), isdone:false}]); 
        setnewtodos(""); 
    }

    function updatetodo(event){
       setnewtodos(event.target.value);
    }

    function deletetodos(id){
        settodos(() =>  todos.filter((todo) => todo.id !==  id));
    }

    function markallasdone(){
        settodos(todos.map((todo) => {
           return { 
            ...todo,
            isdone:true, 
           }
        }));
    }

    function markasdone(id){
        settodos(todos.map((todo)=> {
            if(todo.id ===id){
               return{
                ...todo,
                isdone:true, 
               }
            }else{
                return todo;
            }
        }));
    }
    return( 
        <div className="todo-container">
            <h1>To Do List</h1> 
            <input placeholder = "Add a task" value={newtodos}onChange={updatetodo} className="todo-input"/> 
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <button onClick={addtodo} className="add-btn">Add </button>
            <ul className="todo-list">
                {
                    todos.map((todo) => {
                    return <li key={todo.id} className="todo-item">
                        <span className={todo.isdone ? "completed" : ""}>{todo.task}</span>
                          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                          <div className="btn-group">
                        <button className="delete-btn" onClick={() => deletetodos(todo.id )}>Delete</button>
                           &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                        <button className="done-btn" onClick={() => markasdone(todo.id)}>Mark as Done </button>
                        </div>
                        </li>;
                    })
                }
            </ul>
            <button className="all-btn" onClick={markallasdone}>Mark All as Done</button>
        </div>
    )
}