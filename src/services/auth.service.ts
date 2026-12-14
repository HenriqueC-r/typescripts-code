import { supabase } from "../config/database.js";

export async function fazerLogin(
    email: string,
    senha: string
) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: senha,
    });
    
    if (error) {
        throw new Error(`Erro ao fazer login: ${error.message}`);
    }

    return data;

} 

export async function fazerLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
        throw new Error(`Erro ao fazer logout: ${error.message}`);
    }
}