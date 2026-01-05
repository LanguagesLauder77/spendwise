import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://wptlzzytjmaxoojdixot.supabase.co'
const supabaseAnonKey = 'sb_publishable_8LTkpO-OeC1H2AqCzvk5iQ_Ybm4Eh3E'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
