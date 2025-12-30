import React from 'react';
import { Account, Transaction, AppState } from '../types';
import { accountsApi, transactionsApi } from '../lib/insforge';

// 简化状态管理实现
let state: AppState = {
    accounts: [],
    transactions: [],
    selectedAccount: null,
    loading: false,
    isLoading: false,
    error: null
};

const listeners: Array<() => void> = [];

const setState = (newState: Partial<AppState>) => {
    state = { ...state, ...newState };
    listeners.forEach(listener => listener());
};

const getState = (): AppState => state;

export const useStore = (): AppState => {
    const [, setTick] = React.useState(0);

    React.useEffect(() => {
        const listener = () => setTick(tick => tick + 1);
        listeners.push(listener);
        return () => {
            const index = listeners.indexOf(listener);
            if (index > -1) {
                listeners.splice(index, 1);
            }
        };
    }, []);

    return state;
};

// 状态操作方法
Object.assign(useStore, {
    // 账户操作
    loadAccounts: async () => {
        setState({ isLoading: true });
        try {
            const { data, error } = await accountsApi.getAll();
            if (error) throw error;
            setState({ accounts: data || [], isLoading: false });
        } catch (error) {
            console.error('加载账户失败:', error);
            setState({ isLoading: false });
        }
    },

    addAccount: async (account: Omit<Account, 'id' | 'created_at'>) => {
        try {
            const { data, error } = await accountsApi.create(account);
            if (error) throw error;

            // 重新加载账户列表
            await (useStore as any).loadAccounts();
        } catch (error) {
            console.error('添加账户失败:', error);
            throw error;
        }
    },

    updateAccount: async (id: string, updates: Partial<Account>) => {
        try {
            const { error } = await accountsApi.update(id, updates);
            if (error) throw error;

            // 更新本地状态
            const newAccounts = state.accounts.map((acc: Account) =>
                acc.id === id ? { ...acc, ...updates } : acc
            );
            setState({
                accounts: newAccounts,
                selectedAccount: state.selectedAccount?.id === id
                    ? { ...state.selectedAccount, ...updates }
                    : state.selectedAccount
            });
        } catch (error) {
            console.error('更新账户失败:', error);
            throw error;
        }
    },

    deleteAccount: async (id: string) => {
        try {
            const { error } = await accountsApi.delete(id);
            if (error) throw error;

            // 更新本地状态
            setState({
                accounts: state.accounts.filter((acc: Account) => acc.id !== id),
                selectedAccount: state.selectedAccount?.id === id ? null : state.selectedAccount
            });
        } catch (error) {
            console.error('删除账户失败:', error);
            throw error;
        }
    },

    selectAccount: (account: Account | null) => {
        setState({ selectedAccount: account });
    },

    // 交易操作
    loadTransactions: async (accountId?: string) => {
        setState({ isLoading: true });
        try {
            let response;
            if (accountId) {
                response = await transactionsApi.getByAccount(accountId);
            } else {
                response = await transactionsApi.getAll();
            }

            if (response.error) throw response.error;

            // 转换数据格式
            const transactions = (response.data || []).map((tx: any) => ({
                ...tx,
                account_id: tx.account_id || tx.wallet_id
            }));

            setState({ transactions, isLoading: false });
        } catch (error) {
            console.error('加载交易失败:', error);
            setState({ isLoading: false });
        }
    },

    addTransaction: async (transaction: Omit<Transaction, 'id' | 'created_at'>) => {
        try {
            const { data, error } = await transactionsApi.create(transaction);
            if (error) throw error;

            // 重新加载交易列表
            await (useStore as any).loadTransactions(transaction.account_id);
        } catch (error) {
            console.error('添加交易失败:', error);
            throw error;
        }
    },

    updateTransaction: async (id: string, updates: Partial<Transaction>) => {
        try {
            const { error } = await transactionsApi.update(id, updates);
            if (error) throw error;

            // 更新本地状态
            const newTransactions = state.transactions.map((tx: Transaction) =>
                tx.id === id ? { ...tx, ...updates } : tx
            );
            setState({ transactions: newTransactions });
        } catch (error) {
            console.error('更新交易失败:', error);
            throw error;
        }
    },

    deleteTransaction: async (id: string) => {
        try {
            const { error } = await transactionsApi.delete(id);
            if (error) throw error;

            // 更新本地状态
            setState({
                transactions: state.transactions.filter((tx: Transaction) => tx.id !== id)
            });
        } catch (error) {
            console.error('删除交易失败:', error);
            throw error;
        }
    },

    // 统计计算
    getAccountBalance: (accountId: string) => {
        const accountTransactions = state.transactions.filter((tx: Transaction) => tx.account_id === accountId);
        return accountTransactions.reduce((total: number, tx: Transaction) => {
            return tx.type === 'income' ? total + tx.amount : total - tx.amount;
        }, 0);
    },

    getTotalIncome: (accountId?: string) => {
        const filteredTransactions = accountId
            ? state.transactions.filter((tx: Transaction) => tx.account_id === accountId)
            : state.transactions;

        return filteredTransactions
            .filter((tx: Transaction) => tx.type === 'income')
            .reduce((total: number, tx: Transaction) => total + tx.amount, 0);
    },

    getTotalExpense: (accountId?: string) => {
        const filteredTransactions = accountId
            ? state.transactions.filter((tx: Transaction) => tx.account_id === accountId)
            : state.transactions;

        return filteredTransactions
            .filter((tx: Transaction) => tx.type === 'expense')
            .reduce((total: number, tx: Transaction) => total + tx.amount, 0);
    },

    getNetBalance: (accountId?: string) => {
        return (useStore as any).getTotalIncome(accountId) - (useStore as any).getTotalExpense(accountId);
    }
});