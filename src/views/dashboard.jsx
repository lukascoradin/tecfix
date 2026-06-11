import { useEffect, useState } from 'react'
import { getOrders } from '../services/orders'

function Dashboard() {
  const [orders, setOrders] = useState([])

  const [totalOrders, setTotalOrders] = useState(0)
  const [pendentes, setPendentes] = useState(0)
  const [emAndamento, setEmAndamento] = useState(0)
  const [finalizadas, setFinalizadas] = useState(0)
  const [canceladas, setCanceladas] = useState(0)
  const [faturamento, setFaturamento] = useState(0)

  async function loadDashboard() {
    const data = await getOrders()
    setOrders(data)

    setTotalOrders(data.length)

    const peding = data.filter(o => o.status === 'Pendente').length
    const in_progress = data.filter(o => o.status === 'Em Andamento').length
    const done = data.filter(o => o.status === 'Finalizada').length
    const canceled = data.filter(o => o.status === 'Cancelada').length

    setPendentes(peding)
    setEmAndamento(in_progress)
    setFinalizadas(done)
    setCanceladas(canceled)

    const total = data
      .filter(o => o.status === 'Finalizada')
      .reduce((acc, o) => acc + Number(o.valor), 0)

    setFaturamento(total)
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-gray-500">Total de OS</p>
          <p className="text-2xl font-bold">{totalOrders}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-gray-500">Pendentes</p>
          <p className="text-2xl font-bold">{pendentes}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-gray-500">Em Andamento</p>
          <p className="text-2xl font-bold">{emAndamento}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-gray-500">Finalizadas</p>
          <p className="text-2xl font-bold">{finalizadas}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-gray-500">Canceladas</p>
          <p className="text-2xl font-bold">{canceladas}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-gray-500">Faturamento</p>
          <p className="text-2xl font-bold">
            R$ {faturamento.toFixed(2)}
          </p>
        </div>

      </div>
    </div>
  )
}

export default Dashboard
