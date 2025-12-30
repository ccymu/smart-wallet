import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { X, Wallet, CreditCard, PiggyBank, Landmark, Check } from 'lucide-react-native';
import { useAccountStore } from '../../store/useAccountStore';

export default function AddAccountModal() {
    const router = useRouter();
    const { addAccount, loading } = useAccountStore();

    const [name, setName] = useState('');
    const [balance, setBalance] = useState('');
    const [icon, setIcon] = useState('Wallet');

    const ICONS = [
        { name: 'Wallet', component: Wallet, label: '现金' },
        { name: 'CreditCard', component: CreditCard, label: '信用卡' },
        { name: 'PiggyBank', component: PiggyBank, label: '储蓄' },
        { name: 'Landmark', component: Landmark, label: '银行' },
    ];

    const handleSave = async () => {
        if (!name || !balance) {
            Alert.alert('提示', '请填写完整信息');
            return;
        }

        const success = await addAccount({
            name,
            balance: parseFloat(balance),
            icon,
        });

        if (success) router.back();
        else Alert.alert('错误', '保存失败');
    };

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1, backgroundColor: 'white' }}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
                    <X size={24} color="#374151" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>添加账户</Text>
                <View style={{ width: 32 }} />
            </View>

            <ScrollView contentContainerStyle={{ padding: 24 }}>
                <Text style={styles.label}>账户名称</Text>
                <TextInput
                    style={styles.input}
                    placeholder="例如：招商银行、微信零钱"
                    value={name}
                    onChangeText={setName}
                />

                <Text style={styles.label}>当前余额</Text>
                <View style={styles.amountBox}>
                    <Text style={styles.currency}>¥</Text>
                    <TextInput
                        style={styles.amountInput}
                        placeholder="0.00"
                        keyboardType="numeric"
                        value={balance}
                        onChangeText={setBalance}
                    />
                </View>

                <Text style={styles.label}>选择图标</Text>
                <View style={styles.iconGrid}>
                    {ICONS.map((item) => {
                        const IconComp = item.component;
                        const isSelected = icon === item.name;
                        return (
                            <TouchableOpacity
                                key={item.name}
                                onPress={() => setIcon(item.name)}
                                style={[styles.iconItem, isSelected && styles.iconItemSelected]}
                            >
                                <IconComp size={28} color={isSelected ? 'white' : '#64748b'} />
                                <Text style={[styles.iconLabel, isSelected && { color: 'white', fontWeight: 'bold' }]}>{item.label}</Text>
                                {isSelected && (
                                    <View style={styles.checkBadge}>
                                        <Check size={10} color="#6366f1" />
                                    </View>
                                )}
                            </TouchableOpacity>
                        )
                    })}
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
                    <Text style={styles.saveText}>{loading ? '保存中...' : '确认添加'}</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 50, paddingBottom: 15 },
    closeBtn: { padding: 8 },
    headerTitle: { fontSize: 18, fontWeight: 'bold' },
    label: { fontSize: 14, fontWeight: '600', color: '#64748b', marginBottom: 10, marginTop: 10 },
    input: { backgroundColor: '#f8fafc', padding: 16, borderRadius: 16, fontSize: 16, color: '#0f172a', marginBottom: 20 },
    amountBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f8fafc', borderRadius: 16, paddingHorizontal: 16, marginBottom: 20 },
    currency: { fontSize: 24, fontWeight: 'bold', color: '#0f172a', marginRight: 10 },
    amountInput: { flex: 1, fontSize: 24, fontWeight: 'bold', paddingVertical: 16, color: '#0f172a' },
    iconGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
    iconItem: { width: '47%', aspectRatio: 1.5, backgroundColor: '#f8fafc', borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 10, borderWidth: 1, borderColor: 'transparent' },
    iconItemSelected: { backgroundColor: '#6366f1' },
    iconLabel: { marginTop: 8, color: '#64748b', fontSize: 12 },
    checkBadge: { position: 'absolute', top: 8, right: 8, width: 16, height: 16, backgroundColor: 'white', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
    footer: { padding: 24, borderTopWidth: 1, borderTopColor: '#f1f5f9' },
    saveBtn: { backgroundColor: '#0f172a', padding: 18, borderRadius: 18, alignItems: 'center', shadowColor: '#0f172a', shadowOpacity: 0.3, shadowRadius: 10 },
    saveText: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});