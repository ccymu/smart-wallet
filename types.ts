// 钱包应用类型定义

export interface Account {
    id: string;
    name: string;
    balance: number;
    type: 'cash' | 'bank' | 'credit' | 'investment';
    currency: string;
    created_at: string;
    is_default?: boolean;
    icon?: string;
}

export interface Transaction {
    id: string;
    account_id: string;
    amount: number;
    type: 'income' | 'expense';
    category: string;
    description: string;
    date: string;
    created_at: string;
}

export interface AppState {
    accounts: Account[];
    transactions: Transaction[];
    loading: boolean;
    isLoading: boolean;
    error: string | null;
    selectedAccount: Account | null;
}

// 钱包统计信息
export interface WalletStats {
    totalBalance: number;
    totalIncome: number;
    totalExpense: number;
    accountCount: number;
    transactionCount: number;
}