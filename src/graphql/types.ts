export type TypeCompte = 'COURANT' | 'EPARGNE';

export type TypeTransaction = 'DEPOT' | 'RETRAIT';

export const TypeCompteValues = {
  COURANT: 'COURANT' as TypeCompte,
  EPARGNE: 'EPARGNE' as TypeCompte,
};

export const TypeTransactionValues = {
  DEPOT: 'DEPOT' as TypeTransaction,
  RETRAIT: 'RETRAIT' as TypeTransaction,
};