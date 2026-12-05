export interface Mensagem {
    id: number;
    nome: string;
    texto: string;
    hora: string;
    criadaEm?: number;
    lado: "esquerdo" | "direito";
}
