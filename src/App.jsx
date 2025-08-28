import { useEffect, useState } from 'react'
import './index.css'  // or './App.css'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { IoMdAdd } from "react-icons/io";
// uuidv4(); // ⇨ '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d'


function App() {

  const [Text, setText] = useState("");
  const [TextArr, setTextArr] = useState([]);
  const [showFinished, setshowFinished] = useState(false)

  useEffect(() => {
    if (TextArr.length > 0) {
      localStorage.setItem("todo", JSON.stringify(TextArr));
    }

  }, [TextArr])

  useEffect(() => {
    if (TextArr != null) {
      let NewArr = JSON.parse(localStorage.getItem("todo"));
      setTextArr(NewArr);
    }
  }, [])


  function handleEdit(id, RawText) {

    setText(RawText)     //For copy and pasting the content of the todo in the input bar as soon as the edit button is clicked

    const newTextArr = TextArr.filter(To_Keep);
    setTextArr(newTextArr);

    function To_Keep(items) {

      if (id !== items.id) {
        return true;

      }
      else {
        return false;
      }
    }

  }

  function handleDelete(id) {

    //using filter function to filter the task you want to delete

    const newTextArr = TextArr.filter(To_Keep);
    setTextArr(newTextArr);
    function To_Keep(items) {

      if (items.id !== id) {
        return true;
      }
      else {
        return false;
      }

    }

  }

  function handleAdd() {

    if (Text.length >= 2) {
      setTextArr([...TextArr, { Text, isCompleted: false, id: uuidv4() }])
      // console.log(TextArr)
      setText("")
    }

  }

  function handleChange(e) {

    setText(e.target.value);
    console.log(e.target.value)
  }

  function handleCheckedBox(index) {

    let newArr = [...TextArr]
    newArr[index].isCompleted = !newArr[index].isCompleted;

    setTextArr(newArr)
  }

  function ToggleFinished() {
    setshowFinished(!showFinished);
  }

  return (
    <>

      <Navbar />

      <div className="container mx-auto my-5 bg-amber-300 md:bg-violet-200 sm:bg-amber-800 p-4 md:w-4xl rounded-2xl">

        <div className=''>
          <h1 className='text-lg font-bold'>To Do List</h1>
        </div>
        <div className=''>
          <div className='AddToDo flex justify-center items-center gap-3'>
            <span>Add Your To Do Task : </span>
            <input onChange={handleChange} type="text" value={Text} className='bg-amber-100 w-40 sm:w-70 md :w-100 rounded-xl p-3' />
            <button onClick={handleAdd} className='bg-violet-600 text-amber-50 w-auto rounded-2xl p-3 font-semibold hover:bg-violet-800 cursor-pointer'><IoMdAdd /></button>
          </div>
          <div className='flex gap-3.5 items-center'>
            <input type='checkbox' checked={showFinished} onChange={ToggleFinished} />
            <span className='font-bold text-green-500'>Your Finished Tasks</span>
          </div>

        </div>

        {
          TextArr.map((items, index) => {
            return (
              (!showFinished || items.isCompleted) &&
              < div key={items.id} className='flex justify-between items-center yourToDo border-1 border-black p-4 rounded-2xl m-2 ' >
                <input type="checkbox" checked={items.isCompleted} onChange={() => { handleCheckedBox(index) }} />
                <div className={items.isCompleted ? "line-through" : ""} >{items.Text}</div>
                <div className="buttons flex gap-1.5">
                  <button onClick={() => { handleEdit(items.id, items.Text) }} className='bg-violet-600 hover:bg-violet-800 cursor-pointer text-amber-50 w-auto rounded-2xl p-3 '><FaRegEdit /></button>
                  <button onClick={() => { handleDelete(items.id) }} className='bg-violet-600 hover:bg-violet-800 cursor-pointer text-amber-50 w-auto rounded-2xl p-3'><MdDelete /></button>
                </div>
              </div>

            )

          })
        }


      </div >




    </>
  )
}

export default App