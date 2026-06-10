import { useState } from 'react'
import Dashboard from './views/dashboard'
import Clients from './views/clients'
import Orders from './views/orders'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <h1 className="text-3xl font-bold px-8 py-2">
          Sistema de Ordens de Serviço
        </h1>
        
        <div className="max-w-6xl mx-auto px-6 py-4 flex gap-6">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`font-medium ${
              activeTab === 'dashboard'
                ? 'text-blue-600'
                : 'text-gray-600'
            }`}
          >
            Dashboard
          </button>

          <button
            onClick={() => setActiveTab('clients')}
            className={`font-medium ${
              activeTab === 'clients'
                ? 'text-blue-600'
                : 'text-gray-600'
            }`}
          >
            Clientes
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`font-medium ${
              activeTab === 'orders'
                ? 'text-blue-600'
                : 'text-gray-600'
            }`}
          >
            Ordens de Serviço
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'clients' && <Clients />}
        {activeTab === 'orders' && <Orders />}
      </main>
    </div>
  )
}

export default App
