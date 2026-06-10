import { useEffect, useState } from 'react'
import { getClients, createClient } from '../services/clients'

function App() {
  const [clients, setClients] = useState([])
  const [showForm, setShowForm] = useState(false)

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  async function loadClients() {
    const data = await getClients()
    setClients(data)
  }

  async function handleCreateClient() {
    if (!nome.trim() || !email.trim() || !telefone.trim()) {
      alert('Preencha todos os campos')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(email)) {
      alert('Digite um e-mail válido')
      return
    }

    try {
      await createClient({
        nome,
        email,
        telefone
      })

      setNome('')
      setEmail('')
      setTelefone('')
      setShowForm(false)

      loadClients()
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    loadClients()
  }, [])

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Criar Cliente
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow p-6 mb-4">
          <input
            type="text"
            placeholder="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="border p-2 rounded w-full mb-2"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-2 rounded w-full mb-2"
          />

          <input
            type="text"
            placeholder="Telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            className="border p-2 rounded w-full mb-4"
          />

          <button
            onClick={handleCreateClient}
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Salvar
          </button>
        </div>
      )}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">
          Clientes
        </h2>

        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">Nome</th>
              <th className="text-left py-2">Email</th>
              <th className="text-left py-2">Telefone</th>
            </tr>
          </thead>

          <tbody>
            {clients.map(client => (
              <tr key={client.id} className="border-b">
                <td className="py-2">{client.nome}</td>
                <td className="py-2">{client.email}</td>
                <td className="py-2">{client.telefone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App
