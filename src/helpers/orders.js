export function getStatusColor(status) {
  switch (status) {
    case 'Pendente':
      return 'bg-red-100 text-red-700'
    case 'Em Andamento':
      return 'bg-yellow-100 text-yellow-700'
    case 'Finalizada':
      return 'bg-green-100 text-green-700'
    case 'Cancelada':
      return 'bg-gray-200 text-gray-700'
    default:
      return 'bg-gray-100 text-gray-600'
  }
}