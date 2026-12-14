import "dotenv/config";
import { fazerLogin, fazerLogout } from "./services/auth.service.js";
import { listarUsuarios } from "./services/usuario.service.js";

async function iniciarAplicacao() {
    try {
        const email = process.env.SUPABASE_EMAIL;
        const senha = process.env.SUPABASE_PASSWORD;

        if (!email || !senha) {
            throw new Error("Credenciais não encontradas!");
        }

        await fazerLogin(email, senha);
        console.log("Login realizado!");

        const usuarios = await listarUsuarios();

        console.log("Seus usuários:", usuarios);

        await fazerLogout();
        console.log("Logout realizado!");

    } catch (error) {
        console.error("Erro:", error);
    }
}

iniciarAplicacao();