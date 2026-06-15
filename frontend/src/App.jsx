import React, {useEffect, useState} from 'react'
import axios from 'axios'

const API = process.env.REACT_APP_API_URL || 'http://localhost:8080/api'

function App(){
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [tasks, setTasks] = useState([])

  useEffect(()=>{
    if(token){
      axios.get(API + '/tasks', { headers: { Authorization: `Bearer ${token}` } }).then(r=> setTasks(r.data)).catch(()=> setTasks([]))
    }
  }, [token])

  const loginDemo = async ()=>{
    try{
      const res = await axios.post(API + '/auth/login', { username: 'demo', password: 'demo' })
      setToken(res.data.token)
      localStorage.setItem('token', res.data.token)
    }catch(e){
      alert('login failed, register first via API')
    }
  }

  return (
    <div style={{padding:20,fontFamily:'Arial'}}>
      <h1>DevTrach Dashboard (frontend)</h1>
      {!token ? (
        <div>
          <p>No token. Click demo login (make sure user exists via API)</p>
          <button onClick={loginDemo}>Login Demo</button>
        </div>
      ) : (
        <div>
          <h2>Your tasks</h2>
          <ul>
            {tasks.map(t=> <li key={t.id}>{t.title} - {t.status}</li>)}
          </ul>
        </div>
      )}
    </div>
  )
}

export default App

