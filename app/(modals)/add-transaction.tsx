import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { X } from 'lucide-react-native';
import { useTransactionStore } from '../../store/useTransactionStore';
import { CATEGORIES, getCategoryById } from '../../utils/categories';

export default function AddTransactionModal() {
    const router = useRouter();
    const { addTransaction, loading } = useTransactionStore();

    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [type, setType] = useState<'expense' | 'income'>('expense');
    const [selectedCategoryId, setSelectedCategoryId] = useState('');

    // 🌟 核心修复：当 Type 改变时，自动选中该类型的第一个分类
    useEffect(() => {
        const validCategories = CATEGORIES.filter(c => c.type === type);
        if (validCategories.length > 0) {
            setSelectedCategoryId(validCategories[0].id);
        }
    }, [type]);

    const handleSave = async () => {
        if (!amount) {
            Alert.alert('提示', '请输入金额');
            return;
        }

        const categoryObj = getCategoryById(selectedCategoryId);

        const success = await addTransaction({
            type,
            amount: parseFloat(amount),
            category: categoryObj.name,
            account_id: 1,
            date: new Date().toISOString(),
            description: description || categoryObj.name,
        });

        if (success) router.back();
        else Alert.alert('错误', '保存失败');
    };

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1, backgroundColor: '#ffffff' }}>
            {/* 顶部 Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
                    <X size={24} color="#374151" />
                </TouchableOpacity>
                <View style={styles.switchContainer}>
                    <TouchableOpacity onPress={() => setType('expense')} style={[styles.switchBtn, type === 'expense' && styles.switchBtnActive]}>
                        <Text style={[styles.switchText, type === 'expense' && { color: '#ef4444' }]}>支出</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setType('income')} style={[styles.switchBtn, type === 'income' && styles.switchBtnActive]}>
                        <Text style={[styles.switchText, type === 'income' && { color: '#10b981' }]}>收入</Text>
                    </TouchableOpacity>
                </View>
                <View style={{ width: 32 }} />
            </View>

            <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
                {/* 金额输入 */}
                <View style={styles.amountBox}>
                    <Text style={[styles.currency, { color: type === 'expense' ? '#ef4444' : '#10b981' }]}>¥</Text>
                    <TextInput
                        style={[styles.amountInput, { color: type === 'expense' ? '#ef4444' : '#10b981' }]}
                        placeholder="0.00"
                        keyboardType="numeric"
                        value={amount}
                        onChangeText={setAmount}
                        autoFocus
                    />
                </View>

                {/* 分类选择 */}
                <Text style={styles.label}>选择分类</Text>
                <View style={styles.grid}>
                    {CATEGORIES.filter(c => c.type === type).map((cat) => {
                        const Icon = cat.icon;
                        const isSelected = selectedCategoryId === cat.id;
                        return (
                            <TouchableOpacity
                                key={cat.id}
                                onPress={() => setSelectedCategoryId(cat.id)}
                                style={[styles.catItem, isSelected && { backgroundColor: type === 'expense' ? '#fef2f2' : '#ecfdf5', borderColor: type === 'expense' ? '#ef4444' : '#10b981', borderWidth: 1 }]}
                            >
                                <Icon size={24} color={isSelected ? (type === 'expense' ? '#ef4444' : '#10b981') : '#9ca3af'} />
                                <Text style={[styles.catName, isSelected && { color: type === 'expense' ? '#ef4444' : '#10b981', fontWeight: 'bold' }]}>{cat.name}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* 备注 */}
                <Text style={styles.label}>备注</Text>
                <TextInput
                    style={styles.input}
                    placeholder="写点什么..."
                    value={description}
                    onChangeText={setDescription}
                />
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity onPress={handleSave} style={[styles.saveBtn, { backgroundColor: type === 'expense' ? '#ef4444' : '#10b981' }]}>
                    <Text style={styles.saveText}>{loading ? '保存中...' : '保 存'}</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    header: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 50, paddingBottom: 10, paddingHorizontal: 20 },
    closeBtn: { padding: 8 },
    switchContainer: { flexDirection: 'row', backgroundColor: '#f3f4f6', borderRadius: 20, padding: 4 },
    switchBtn: { paddingHorizontal: 20, paddingVertical: 6, borderRadius: 16 },
    switchBtnActive: { backgroundColor: 'white', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 2, elevation: 1 },
    switchText: { fontWeight: '600', color: '#6b7280' },
    amountBox: { flexDirection: 'row', justifyContent: 'center', alignItems: 'baseline', marginVertical: 30 },
    currency: { fontSize: 30, fontWeight: 'bold', marginRight: 4 },
    amountInput: { fontSize: 50, fontWeight: 'bold' },
    label: { fontSize: 14, color: '#6b7280', marginBottom: 10, fontWeight: '600' },
    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 20 },
    catItem: { width: '30%', aspectRatio: 1, backgroundColor: '#f9fafb', borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
    catName: { marginTop: 8, fontSize: 12, color: '#6b7280' },
    input: { backgroundColor: '#f9fafb', padding: 16, borderRadius: 16, fontSize: 16 },
    footer: { padding: 20, borderTopWidth: 1, borderTopColor: '#f3f4f6' },
    saveBtn: { padding: 16, borderRadius: 16, alignItems: 'center' },
    saveText: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});