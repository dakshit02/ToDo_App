import { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';

function App() {

  const [Text, setText] = useState("");
  const [Textarr, setTextarr] = useState([]);

  // const [EditText, setEditText] = useState("");




  useEffect(() => {

    let savedList = JSON.parse(localStorage.getItem("todolist"));
    if (savedList !== null) {
      JSON.parse(localStorage.getItem("todolist"));
      setTextarr(savedList);

    }

  }, [])

  useEffect(() => {
    if (Textarr.length > 0) {   // only save if there's actually something
      localStorage.setItem("todolist", JSON.stringify(Textarr));
    }
  }, [Textarr])





  // function savetoLS() {
  //   localStorage.setItem("todolist", JSON.stringify(Textarr));
  // }


  function handleChange(e) {

    setText(e.target.value);
    // console.log(e);
    // console.log(e.target);
    // console.log(e.target.value);
    // console.log(e.target.name);


  }

  function handleAdd() {
    // console.log({ Text });
    setTextarr([...Textarr, { Text, isCompleted: false, id: uuidv4() }]);
    setText("");
    // console.log(Textarr);
    // savetoLS();



  }

  function handleDelete(id) {

    // console.log("I will delete this index item:-", index, "with key :-", id);
    const newArr = Textarr.filter(shouldkeep)
    setTextarr(newArr);

    function shouldkeep(items) {
      if (items.id !== id) {
        return true;

      }
      else {
        return false;
      }
    }

    // savetoLS();
    // console.log("Deleting id:", id);
    // console.log("Current Textarr:", Textarr)//;

  }

  function handleEdit(id, RawText) {

    setText(RawText);

    let newTextarr = Textarr.filter(shouldkeep);

    setTextarr(newTextarr);

    function shouldkeep(items) {
      if (items.id !== id) {
        return true;
      }
      else {
        return false;
      }
    }


  }



  function handleCheckbox(index) {
    console.log("I will check the index :", index);
    // setTextarr([...Textarr],{Text, isCompleted: true})

    let newArr = [...Textarr];
    newArr[index].isCompleted = !newArr[index].isCompleted;
    setTextarr(newArr);
    // savetoLS();


  }


  return (
    <>

      <input type="text" name='text' value={Text} onChange={handleChange} />
      <button disabled={Text.length < 3} onClick={handleAdd}>Add</button>

      <p>You wrote : {Text}</p>

      {/* <input type="text" name='EditText' value={EditText} placeholder='Edit your todo here ' className='bg-amber-800' onChange={handleinputEdit} /> */}



      {/* Showing the list  - List Rendering */}

      <div className='flex'>
        <div className="text">
          {
            Textarr.map((items, index) => {
              return (
                <div className='flex gap-8' key={items.id}>
                  <input type="checkbox" name='checkbox' onChange={() => { handleCheckbox(index) }} />
                  <div className={items.isCompleted ? "line-through" : ""}>
                    {items.Text}
                  </div>
                  <div className="buttons flex gap-7">
                    <button onClick={() => { handleDelete(items.id) }} className='bg-amber-600'>Delete</button>
                    <button onClick={() => { handleEdit(items.id, items.Text) }} className='bg-amber-300'>Edit</button>
                  </div>
                </div>

              )
            })
          }

        </div>



      </div>


    </>
  )
}

export default App
