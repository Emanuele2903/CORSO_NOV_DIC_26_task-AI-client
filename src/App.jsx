import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Login from './pages/Login.jsx'
import TaskList from './pages/TaskList.jsx'
import TaskDetail from './pages/TaskDetail.jsx'
import TaskForm from './pages/TaskForm.jsx'
import AiCreate from './pages/AiCreate.jsx'
import Chat from './pages/Chat.jsx'
import AgentChat from './pages/AgentChat.jsx'
import AskDispense from './pages/AskDispense.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main className="container">
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <TaskList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tasks/new"
            element={
              <ProtectedRoute>
                <TaskForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tasks/ai"
            element={
              <ProtectedRoute>
                <AiCreate />
              </ProtectedRoute>
            }
          />
          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <Chat />
              </ProtectedRoute>
            }
          />
          <Route
            path="/agente"
            element={
              <ProtectedRoute>
                <AgentChat />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dispense"
            element={
              <ProtectedRoute>
                <AskDispense />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tasks/:id"
            element={
              <ProtectedRoute>
                <TaskDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tasks/:id/edit"
            element={
              <ProtectedRoute>
                <TaskForm />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<p>Pagina non trovata.</p>} />
        </Routes>
      </main>
    </>
  )
}
