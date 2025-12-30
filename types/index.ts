// 账户类型定义
export interface Account {
    id: string;
    name: string;
    balance: number;
    icon: string;
    is_default?: boolean;
    created_at: string;
}

// 交易类型定义
export interface Transaction {
    id: string;
    type: 'income' | 'expense';
    amount: number;
    category: string;
    account_id: string;
    date: string;
    description?: string;
    image_url?: string;
    created_at: string;
}

// 交易类别定义
export const TRANSACTION_CATEGORIES = {
    income: [
        '工资收入',
        '投资收益',
        '兼职收入',
        '奖金',
        '其他收入'
    ],
    expense: [
        '餐饮',
        '交通',
        '购物',
        '娱乐',
        '医疗',
        '教育',
        '住房',
        '通讯',
        '其他支出'
    ]
} as const;

// 账户图标定义
export const ACCOUNT_ICONS = [
    '💰', '💳', '🏦', '📱', '💼', '👛', '💎', '🏠', '🚗', '✈️'
];