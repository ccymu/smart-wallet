import { create } from 'zustand';
import { supabase } from '../lib/insforge';

export interface Transaction {
    id: number;
    amount: number;
    category: string;
    account_id: any;
    date: string;
    description: string;
    type: 'expense' | 'income';
    created_at?: string;
}

// 导出这个类型以解决 add-transaction.tsx 的报错
export type TransactionFormData = Omit<Transaction, 'id' | 'created_at'>;

interface TransactionStore {
    transactions: Transaction[];
    loading: boolean;
    error: string | null;
    fetchTransactions: () => Promise<void>;
    addTransaction: (transaction: TransactionFormData) => Promise<boolean>;
    clearAll: () => void;
}

export const useTransactionStore = create<TransactionStore>((set, get) => ({
    transactions: [],
    loading: false,
    error: null,

    fetchTransactions: async () => {
        set({ loading: true, error: null });
        try {
            const { data, error } = await supabase
                .from('transactions')
                .select('*')
                .order('date', { ascending: false });

            if (error) throw error;
            set({ transactions: data || [], loading: false });
        } catch (error: any) {
            console.error('Fetch Error:', error);
            set({ error: error.message, loading: false });
        }
    },

    addTransaction: async (newTransaction) => {
        set({ loading: true, error: null });
        try {
            const { error } = await supabase.from('transactions').insert([newTransaction]);
            if (error) throw error;
            await get().fetchTransactions();
            return true;
        } catch (error: any) {
            console.error('Add Error:', error);
            set({ error: error.message, loading: false });
            return false;
        }
    },

    clearAll: () => set({ transactions: [] }),
}));