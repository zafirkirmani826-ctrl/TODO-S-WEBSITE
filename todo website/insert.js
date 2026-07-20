// insert.js
import { supabase } from './supabaseClient.js'

const { data, error } = await supabase
.from("Todo Website Projects")
  .insert({
    title: 'Learn Supabase',
    description: 'Connect my Todo website',
    completed: false
  })
  .select()

if (error) {
  console.error('Insert failed:', error.message)
} else {
  console.log('Inserted:', data)
}