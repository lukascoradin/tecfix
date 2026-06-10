import { supabase } from '../supabaseClient'

export async function getClients() {
  const { data, error } = await supabase
    .from('clientes')
    .select('*')
    .order('nome')

  if (error) throw error

  return data
}

export async function createClient(client) {
  const { data, error } = await supabase
    .from('clientes')
    .insert([client])
    .select()

  if (error) throw error

  return data
}
