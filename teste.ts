interface Usuario {
    id: string;
    email: string;
}

const usuarios: Usuario[] = [
    { id: "1", email: "caio@email.com" },
    { id: "2", email: "ana@email.com" },
    { id: "3", email: "pedro@email.com" },
    { id: "4", email: "maria@email.com" }
];


function buscarUsuarioPorEmail(
    email: string
): Usuario | undefined {

    return usuarios.find(usuario => usuario.email === email);
    


} 