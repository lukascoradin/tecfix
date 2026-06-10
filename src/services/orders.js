import { supabase } from '../supabaseClient'

export async function getOrders() {
  const { data, error } = await supabase
    .from('ordens_servico')
    .select('*, clientes!inner(nome)')
    .order('created_at', { ascending: false })

  if (error) throw error

  return data
}

export async function createOrder(order) {
  const { data, error } = await supabase
    .from('ordens_servico')
    .insert([order])
    .select()

  if (error) throw error

  return data
}

export async function updateOrderStatus(id, status) {
  const { data, error } = await supabase
    .from('ordens_servico')
    .update({ status })
    .eq('id', id)
    .select()

  if (error) throw error

  return data
}
