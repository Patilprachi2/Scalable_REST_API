import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API = process.env.REACT_APP_API_URL || 'http://localhost:4000/api/v1';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [msg, setMsg] = useState(null);

  useEffect(() => { if (token) fetchTasks(); }, [token]);

  const register = async () => {
    try {
      const r = await axios.post(`${API}/auth/register`, { email, password });
      setToken(r.data.token);
      localStorage.setItem('token', r.data.token);
      setMsg('Registered and logged in');
    } catch (e) { setMsg(e.response?.data?.message || 'Error'); }
  }

  const login = async () => {
    try {
      const r = await axios.post(`${API}/auth/login`, { email, password });
      setToken(r.data.token);
      localStorage.setItem('token', r.data.token);
      setMsg('Logged in');
    } catch (e) { setMsg(e.response?.data?.message || 'Error'); }
  }

  const fetchTasks = async () => {
    try {
      const r = await axios.get(`${API}/tasks`, { headers: { Authorization: `Bearer ${token}` } });
      setTasks(r.data);
    } catch (e) { setMsg('Failed to fetch tasks'); }
  }

  const createTask = async () => {
    try {
      const r = await axios.post(`${API}/tasks`, { title }, { headers: { Authorization: `Bearer ${token}` } });
      setTasks(prev=>[r.data, ...prev]);
      setTitle('');
    } catch (e) { setMsg(e.response?.data?.message || 'Error creating task'); }
  }

  const logout = () => { localStorage.removeItem('token'); setToken(null); setTasks([]); }

  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      <h2>Scalable API — Frontend Test UI</h2>
      <div style={{ marginBottom: 10 }}>
        <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button onClick={register}>Register</button>
        <button onClick={login}>Login</button>
        <button onClick={logout}>Logout</button>
      </div>

      { token ? (
        <div>
          <h3>Protected Dashboard</h3>
          <div>
            <input placeholder="new task title" value={title} onChange={e=>setTitle(e.target.value)} />
            <button onClick={createTask}>Create Task</button>
            <button onClick={fetchTasks}>Refresh</button>
          </div>
          <ul>
            {tasks.map(t=> <li key={t.id}>{t.title} — {t.completed ? '✅' : '❌'}</li>)}
          </ul>
        </div>
      ) : (
        <div>Please register or login to access the dashboard.</div>
      )}

      {msg && <div style={{ marginTop: 10 }}>{msg}</div>}
    </div>
  );
}

export default App;
