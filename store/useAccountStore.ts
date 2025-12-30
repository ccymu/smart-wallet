import { create } from 'zustand';
import { supabase } from '../lib/insforge';

export interface Account {
    id: number;
    name: string;
    balance: number;
    icon: string;
}

interface AccountStore {
    accounts: Account[];
    loading: boolean;
    fetchAccounts: () => Promise<void>;
    addAccount: (account: Omit<Account, 'id'>) => Promise<boolean>;
    getTotalBalance: () => number;
    clearAll: () => void;
}

export const useAccountStore = create<AccountStore>((set, get) => ({
    accounts: [],
    loading: false,

    // ✅ 真正的获取逻辑
    fetchAccounts: async () => {
        set({ loading: true });
        try {
            const { data, error } = await supabase.from('accounts').select('*').order('id');
            if (error) throw error;
            set({ accounts: data || [], loading: false });
        } catch (e) {
            console.error(e);
            set({ loading: false });
        }
    },

    // ✅ 真正的添加逻辑
    addAccount: async (newAccount) => {
        set({ loading: true });
        try {
            const { error } = await supabase.from('accounts').insert([newAccount]);
            if (error) throw error;

            // 添加成功后刷新列表
            await get().fetchAccounts();
            set({ loading: false });
            return true;
        } catch (e) {
            console.error(e);
            set({ loading: false });
            return false;
        }
    },

    getTotalBalance: () => {
        const { accounts } = get();
        return accounts.reduce((sum, acc) => sum + (Number(acc.balance) || 0), 0);
    },

    clearAll: () => set({ accounts: [] }),
}));