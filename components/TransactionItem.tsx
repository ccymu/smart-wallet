import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getCategoryById } from '../utils/categories';
import { Transaction } from '../store/useTransactionStore';

interface Props {
    transaction: Transaction;
}

const TransactionItem: React.FC<Props> = ({ transaction }) => {
    // 获取分类信息
    const category = getCategoryById(transaction.category);
    const Icon = category.icon;
    const isExpense = transaction.type === 'expense';

    return (
        <View style={styles.card}>
            <View style={styles.leftSection}>
                <View style={[styles.iconBox, { backgroundColor: category.color + '20' }]}>
                    <Icon size={20} color={category.color} />
                </View>
                <View style={{ marginLeft: 12 }}>
                    <Text style={styles.title}>{category.name}</Text>
                    <Text style={styles.date}>
                        {transaction.description || new Date(transaction.date).toLocaleDateString()}
                    </Text>
                </View>
            </View>
            <Text style={[styles.amount, { color: isExpense ? '#1f2937' : '#10b981' }]}>
                {isExpense ? '-' : '+'}¥{transaction.amount}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        // 阴影效果
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    leftSection: { flexDirection: 'row', alignItems: 'center' },
    iconBox: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
    title: { fontSize: 16, fontWeight: 'bold', color: '#1f2937' },
    date: { fontSize: 12, color: '#9ca3af', marginTop: 2 },
    amount: { fontSize: 18, fontWeight: 'bold' }
});

export default TransactionItem;