import { createClient } from '@supabase/supabase-js'
import dotenv from "dotenv"
dotenv.config();

const supabaseUrl = process.env.urlDB;
const supabaseKey = process.env.passDB;

export const supabase = createClient(supabaseUrl, supabaseKey)
