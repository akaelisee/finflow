export type Transactions = {
    id: string,
    accountId: string,
    categoryId: string | null,
    amount: number, // Centimes. Négatif = dépense, positif = revenu
    label: string,
    transactionDate: string, 
    importedFrom: "MANUAL",
    note: string,
    createdAt: string,
    updatedAt: string,

}

export type CreateTransactionsInput = {
    accountId: string,
    categoryId: string | null,
    amount: number,
    label: string,
    transactionDate: string,
    note: string,
}

export type UpdateTransactionsInput = {
    accountId: string,
    categoryId: string | null,
    amount: number,
    label: string,
    transactionDate: string,
    note: string,
}