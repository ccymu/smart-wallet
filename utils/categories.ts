import {
    Utensils, ShoppingCart, Car, Coffee, Zap,
    Home, Smartphone, Gift, Smile, HelpCircle,
    Briefcase, TrendingUp, Award, Wallet
} from 'lucide-react-native';

// 定义分类数据
export const CATEGORIES = [
    // --- 支出类 ---
    { id: '1', name: '餐饮', icon: Utensils, color: '#ef4444', type: 'expense' },
    { id: '2', name: '购物', icon: ShoppingCart, color: '#f59e0b', type: 'expense' },
    { id: '3', name: '交通', icon: Car, color: '#3b82f6', type: 'expense' },
    { id: '4', name: '日用', icon: Coffee, color: '#10b981', type: 'expense' },
    { id: '5', name: '居住', icon: Home, color: '#6366f1', type: 'expense' },
    { id: '6', name: '娱乐', icon: Smile, color: '#8b5cf6', type: 'expense' },
    { id: '7', name: '医疗', icon: Zap, color: '#ec4899', type: 'expense' },
    // --- 收入类 ---
    { id: '10', name: '工资', icon: Briefcase, color: '#059669', type: 'income' },
    { id: '11', name: '兼职', icon: Wallet, color: '#34d399', type: 'income' },
    { id: '12', name: '理财', icon: TrendingUp, color: '#fcd34d', type: 'income' },
    { id: '13', name: '奖金', icon: Award, color: '#fbbf24', type: 'income' },
    { id: '0', name: '其他', icon: HelpCircle, color: '#9ca3af', type: 'expense' },
];

export const getCategoryById = (idOrName: string | number) => {
    const cat = CATEGORIES.find(c => c.id == idOrName || c.name === idOrName);
    // 默认返回其他
    return cat || CATEGORIES[CATEGORIES.length - 1];
};