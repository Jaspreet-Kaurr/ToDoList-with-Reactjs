import { useState, useEffect } from "react"
import Navbar from "./components/Navbar"
import { v4 as uuidv4 } from 'uuid';  //from UUID npm - to create unique IDs ....uuidv4() generates a unique ID, useful to identify each todo item.
import { FaEdit } from "react-icons/fa";   // importing icons from React-icons
import { RiDeleteBin2Fill } from "react-icons/ri";


function App() {

  const [todo, setTodo] = useState("")      // Holds the current value of the input field (i.e., one todo at a time)
  // keep in mind ..  todo is our input text 
  // todos is the array which holds all todo.....This is an array of all todo items (each being an object with id, todo, and isCompleted).
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)  //...A boolean flag to toggle visibility of completed todos



  // Runs once on component mount ([] dependency array).
  // Ensures todos persist across page reloads. ..Persistent – remains after refresh or close
  useEffect(() => {
    let todoString = localStorage.getItem("todos")   // This -  when todoString is NULL
    if (todoString) {   //  execute only when todoSting is NOT NULL ...
      let todos = JSON.parse(localStorage.getItem("todos"))
      console.log(todos); // should log ["item1", "item2"]
      setTodos(todos)
    }
  }, [])
  


  // Toggles showFinished between true and false.
  const toggleFinished = () => {
    setshowFinished(!showFinished)
    // saveToLS()
  }
 


  // Saves the todos array as a JSON string in localStorage.
  // now use this saveToLS wherever we are  handleAdd..handleEdit ..and handleDelete
  // everything will remain intact ... nothing will be lost if refresh or if opens that local server in new tab
  const saveToLS = () => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }



  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])  //...Adds a new todo to the list with:  A unique id  Current input todo  isCompleted: false
    setTodo("")   //Clears the input field after addin
    saveToLS()     //Saves the updated list to localStorage
  }



// Updates the todo state as the user types in the input field.
  const handleChange = (e) => {
    setTodo(e.target.value)
    // saveToLS()
  }


  // const handleEdit = (e, id) => {
  //   let t = todos.filter(i => i.id === id)
  //   setTodo(t[0].todo)
  //   // This will delete previous one , and  above code create a new one with new ID
  //   let newTodos = todos.filter(item => {
  //     return item.id !== id
  //   });
  //   setTodos(newTodos)
  //   saveToLS()
  // }
  const handleEdit = (e, id) => {
    const todoToEdit = todos.find(i => i.id === id)
    if (todoToEdit) {
      setTodo(todoToEdit.todo)
       // This will delete previous one , and  above code create a new one with new ID
      const newTodos = todos.filter(item => item.id !== id)
      setTodos(newTodos)
    }
    saveToLS()
  }
//  -  Finds the todo by id.

//  -  Sets its text back into the input field.

//   - Removes it from the list (so when you click "Save", it'll re-add with new ID).

//   -  Saves the new list.




  // before deleting  it  .. ask user .. Are u sure u want to delete this todo ?  --> for this .. Use confirm func 
  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    saveToLS()
  }

  

  // Toggle Todo Completion Status
  const handleCheckbox = (e) => {
    // name attribute of the checkbox holds the todo’s id. 
    let id = e.target.name;   // whatever the todo i have .. jo bhi todo iss ID ka hai uska set isComplete se change krdo
    // if i don't copy like this .. then new obj will not create
    // console.log(`The id is ${id}`)
    let index = todos.findIndex(item => {
      return item.id == id;
    })
    // console.log(index)
    let newTodos = [...todos];   // if i don't copy like this ... then new array will not created
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    // saveToLS()
  }




  return (
    <>
      <Navbar />
      <div className="mx-3   md:container   md:mx-auto   my-5   rounded-xl   p-5   bg-cyan-100   min-h-[80vh]   md:w-[40%]  ">
        <h1 className="font-bold  text-center text-3xl ">iTask - Manage your Todos at one place</h1>
        <div className="addTodo my-5  flex  flex-col  gap-3 ">
          <h2 className="text-2xl font-bold" >Add a Todo</h2>
          <div className="flex  gap-2">
            <input onChange={handleChange} value={todo} className='bg-white  w-full  rounded-lg  px-2  py-1' type="text" />
            <button onClick={handleAdd} disabled={todo.length < 1} className="bg-cyan-800 hover:bg-cyan-900  disabled:bg-cyan-800  p-4 py-2 text-sm font-bold text-white rounded-md  cursor-pointer" >Save</button>
          </div>
        </div> 
        {/* If showFinished is unchecked, it hides completed todos. */}
        <input className="my-4" onChange={toggleFinished} type="checkbox" checked={showFinished} /> Show Finished
        <div className="h-[1px] bg-black  opacity-15  w-[90%]  mx-auto  my-2 " ></div>
        <h2 className="text-2xl font-bold" >Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div className="m-5" >No Todos to Display</div>}

          {todos.map(item => {

            // This condition means .. show only notCompleted task .. until showFinished (show all completed...not completed everything) is not checked
            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo  flex  my-3  justify-between">
              <div className="flex gap-5">
                <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id="" />
                <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              </div>
              <div className="buttons  flex h-full">
              {/* Edit button: puts the text back in the input to re-save. */}
                <button onClick={(e) => { handleEdit(e, item.id) }} className="bg-cyan-800 hover:bg-cyan-900 p-3 py-1 text-sm font-bold text-white rounded-md mx-2 cursor-pointer"  ><FaEdit /></button>
                {/* on onclick .. event jayega and id  */}
                {/* Delete button: removes it from the list. */}
                <button onClick={(e) => { handleDelete(e, item.id) }} className="bg-cyan-800 hover:bg-cyan-900 p-3 py-1 text-sm font-bold text-white rounded-md mx-1 cursor-pointer" ><RiDeleteBin2Fill /></button>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
