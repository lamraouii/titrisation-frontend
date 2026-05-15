export interface Operation {
    id?: number;
    nom: string;
    pays: string;
    type: "Debt" | "Equity";
    montant: number;
    dateEmission: string;
    secteur: string;
}