import { useEffect, useState } from 'react'
import { getOrders, updateOrderStatus, createOrder } from '../services/orders'
import { getClients } from '../services/clients'
import { getStatusColor } from '../helpers/orders'

function Orders() {
  const [orders, setOrders] = useState([])
  const [clients, setClients] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [clienteId, setClienteId] = useState('')
  const [descricao, setDescricao] = useState('')
  const [valor, setValor] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  async function loadOrders() {
    const data = await getOrders()
    setOrders(data)
  }

  async function loadClients() {
    const data = await getClients()
    setClients(data)
  }

  async function handleCreateOrder() {
    console.log('clienteId selecionado:', clienteId)

    if (!clienteId || !descricao.trim() || !valor) {
      alert('Preencha todos os campos')
      return
    }

    try {
      await createOrder({
        cliente_id: clienteId,
        descricao,
        valor: Number(valor),
        status: 'Pendente'
      })

      setClienteId('')
      setDescricao('')
      setValor('')
      setShowForm(false)

      loadOrders()
    } catch (error) {
      console.error(error)
    }
  }

  async function handleStatusChange(id, status) {
    await updateOrderStatus(id, status)
    loadOrders()
  }

  useEffect(() => {
    loadOrders()
    loadClients()
  }, [])

  const filteredOrders = statusFilter
    ? orders.filter(order => order.status === statusFilter)
    : orders

  return (
    <div className="max-w-6xl mx-auto p-6">

      <div className="flex justify-end mb-4">
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Criar Ordem
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow p-6 mb-4">

          <select
            value={clienteId}
            onChange={(e) => setClienteId(e.target.value)}
            className="border p-2 rounded w-full mb-2"
          >
            <option value="">Selecione um cliente</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Descrição"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            className="border p-2 rounded w-full mb-2"
          />

          <input
            type="number"
            placeholder="Valor"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            className="border p-2 rounded w-full mb-2"
          />

          <button
            onClick={handleCreateOrder}
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Salvar
          </button>
        </div>
      )}

      <div className="bg-white rounded-xl shadow p-6">

        <div className="mb-4 flex items-center gap-2">
          <span className="text-sm text-gray-600">Filtrar:</span>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="">Todos</option>
            <option value="Pendente">Pendente</option>
            <option value="Em Andamento">Em Andamento</option>
            <option value="Finalizada">Finalizada</option>
            <option value="Cancelada">Cancelada</option>
          </select>
        </div>

        <h2 className="text-xl font-semibold mb-4">
          Ordens de Serviço
        </h2>

        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">Cliente</th>
              <th className="text-left py-2">Descrição</th>
              <th className="text-left py-2">Valor</th>
              <th className="text-left py-2">Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.map(order => (
              <tr key={order.id} className="border-b">
                <td className="py-2">
                  {order.clientes?.nome}
                </td>

                <td className="py-2">
                  {order.descricao}
                </td>

                <td className="py-2">
                  R$ {order.valor}
                </td>

                <td className="py-2 flex items-center gap-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>

                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    className="text-sm bg-transparent border-0"
                  >
                    <option>Pendente</option>
                    <option>Em Andamento</option>
                    <option>Finalizada</option>
                    <option>Cancelada</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Orders
