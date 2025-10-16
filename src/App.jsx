import { useEffect, useState } from 'react'
import './App.css'
import { AiOutlineDelete } from 'react-icons/ai';
import { BsCheckLg } from 'react-icons/bs';
import axios from 'axios';
import { FaCalendarCheck } from "react-icons/fa";

function App() {
  const [isCompleteScreen, setIsCompleteScreen] = useState(false);
  const [allTodos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [CompletedTodos, setCompletedTodos] = useState([]);

  const fetchTodos = async () => {
    try {
      const res = await axios.get('http://localhost:3001/tasks');
      setTodos(res.data);
    } catch (error) {
      console.error('取得エラー:', error);
    }
  };

  const handleAddTodo = async () => {
    try {
      await axios.post('http://localhost:3001/add', {
        title: newTitle,
        description: newDescription
      });

      fetchTodos();

      setNewTitle('');
      setNewDescription('');
    } catch (error) {
      console.error('追加エラー:', error);
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/task/${id}`);
      fetchTodos();
    } catch (error) {
      console.error('削除エラー:', error);
    }
  };

  const handleComplete = (index)=> {
    let now = new Date();
    let dd = now.getDate();
    let mm = now.getMonth() + 1;
    let yyyy = now.getFullYear();
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();
    let completedOn = dd + '-' + mm + '-' + yyyy + ' ' + h + ':' + m + ':' + s;

    let filteredItem = {
      ...allTodos[index],
      completedOn: completedOn
    }

    let updatedCompletedArr = [...CompletedTodos];
    updatedCompletedArr.push(filteredItem);
    setCompletedTodos(updatedCompletedArr);
  }

  const CompleteClick = (id, index) => {
    handleDeleteTodo(id);
    handleComplete(index);
  }

  useEffect(() => {
    fetchTodos();
  }, []);


  return (

    <div className='App'>
      <h1>To-Do-List</h1>


      <div className='todo-wrapper'>
        <div className='todo-input'>
          <div className='todo-input-item'>
            <label>Title:</label>
            <input type="text" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder='タスクを入力' />
          </div>
          <div className='todo-input-item'>
            <label>Description:</label>
            <input type="text" value={newDescription} onChange={(e) => setNewDescription(e.target.value)} placeholder='説明を入力' />
          </div>
          <div className='todo-input-item'>
            <button type='button' onClick={handleAddTodo} className='primaryBtn'>Add</button>
          </div>
        </div>

        <div className='btn-area'>
          <button className={`secondaryBtn ${isCompleteScreen === false && 'active'}`} onClick={() => setIsCompleteScreen(false)}>Todo</button>
          <button className={`secondaryBtn ${isCompleteScreen === true && 'active'}`} onClick={() => setIsCompleteScreen(true)}>Completed</button>
        </div>

        <div className='todo-list'>

          {isCompleteScreen===false && allTodos.map((item, index) => {
            return (
              <div className='todo-list-item' key={index}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <div>
                  <AiOutlineDelete className='icon' onClick={() => handleDeleteTodo(item.id)} title='タスクを削除する' />
                  <BsCheckLg className='check-icon' onClick={()=>CompleteClick(item.id, index)} title='タスクを完了する' />
                </div>
              </div>
            );
          })}

          {isCompleteScreen===true && CompletedTodos.map((item, index) => {
            return (
              <div className='todo-list-item' key={index}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <p><small>完了履歴: {item.completedOn}</small></p>
                </div>

                <div>
                  <FaCalendarCheck className='checkfa-icon' />
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </div>

  )
}

export default App
