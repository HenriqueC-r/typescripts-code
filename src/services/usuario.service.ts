import { supabase } from "../config/database.js";

export async function listarUsuarios() {

    const { data, error } = await supabase
        .from("usuarios")
        .select("*");

        if (error) {
            throw new Error(`Erro ao listar usuários: ${error.message}`);
        }
    return data;
}

