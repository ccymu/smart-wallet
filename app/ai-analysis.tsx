import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, ActivityIndicator, StyleSheet, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Send, Bot, User, Mic } from 'lucide-react-native';
import { useTransactionStore } from '../store/useTransactionStore';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AIAnalysisScreen() {
    const router = useRouter();
    const { addTransaction } = useTransactionStore();
    const scrollViewRef = useRef<ScrollView>(null);

    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [isRecording, setIsRecording] = useState(false); // 是否正在录音

    const [messages, setMessages] = useState([
        { id: 1, role: 'ai', text: '你好！我是你的 AI 财务助手。\n\n你可以按住底部的麦克风对我说：\n“今天星巴克花了 70”\n“打车回家花了 35”\n\n我会自动帮你记账！' },
    ]);

    // --- 模拟语音识别逻辑 ---
    const startRecording = () => {
        setIsRecording(true);
    };

    const stopRecording = () => {
        setIsRecording(false);
        setLoading(true);

        // 模拟语音识别延迟
        setTimeout(() => {
            setLoading(false);
            // 🌟 演示专用：假装识别出了这句话
            // 你可以在演示时根据需要修改这里，比如改成 "打车回家花了 35"
            const simulatedText = "今天去星巴克买了两杯咖啡花了 70 元";
            setInput(simulatedText);
        }, 800);
    };

    // --- 发送与 AI 分析逻辑 ---
    const handleSend = async () => {
        if (!input.trim()) return;

        const userText = input;
        const userMsg = { id: Date.now(), role: 'user', text: userText };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        // AI 思考与处理
        setTimeout(async () => {
            let responseText = "";

            // 1. 智能提取金额 (支持整数和小数)
            const amountMatch = userText.match(/(\d+(\.\d+)?)/);

            if (amountMatch) {
                const amount = parseFloat(amountMatch[0]);
                let category = "其他";
                let type: 'expense' | 'income' = 'expense';
                let description = "AI 智能记账";

                // 2. 智能分类与备注提取
                if (userText.includes("星巴克") || userText.includes("咖啡") || userText.includes("吃") || userText.includes("餐")) {
                    category = "餐饮";
                    description = userText.includes("星巴克") ? "星巴克咖啡" : "餐饮消费";
                }
                else if (userText.includes("车") || userText.includes("路") || userText.includes("油")) {
                    category = "交通";
                    description = "交通出行";
                }
                else if (userText.includes("买") || userText.includes("超市") || userText.includes("购")) {
                    category = "购物";
                    description = "购物消费";
                }
                else if (userText.includes("工资") || userText.includes("奖金")) {
                    category = "工资";
                    type = "income";
                    description = "收入入账";
                }

                // 3. 调用 Store 记账
                await addTransaction({
                    type,
                    amount,
                    category,
                    account_id: 1,
                    date: new Date().toISOString(),
                    description: description, // 使用提取的备注
                });

                responseText = `✅ 识别成功，已自动记账！\n\n金额：¥${amount}\n分类：${category}\n备注：${description}`;
            }
            else {
                // 普通聊天回复
                if (userText.includes("你好")) responseText = "你好！请按住麦克风告诉我你的花销。";
                else if (userText.includes("谢谢")) responseText = "不客气，为您服务是我的荣幸！";
                else responseText = "我没听清金额，请再说一次，例如：“午饭 25 元”";
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, role: 'ai', text: responseText }]);
            setLoading(false);
            scrollViewRef.current?.scrollToEnd({ animated: true });
        }, 1000);
    };

    return (
        <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
            <SafeAreaView edges={['top']} style={{ flex: 1 }}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={{ padding: 5 }}>
                        <ArrowLeft size={24} color="#000" />
                    </TouchableOpacity>
                    <Text style={{ fontSize: 18, fontWeight: 'bold' }}>AI 语音记账</Text>
                    <View style={{ width: 30 }} />
                </View>

                <ScrollView ref={scrollViewRef} style={{ flex: 1, padding: 15 }} contentContainerStyle={{ paddingBottom: 20 }}>
                    {messages.map((msg) => (
                        <View key={msg.id} style={[styles.msgRow, msg.role === 'user' ? { justifyContent: 'flex-end' } : { justifyContent: 'flex-start' }]}>
                            {msg.role === 'ai' && <View style={styles.avatarAi}><Bot size={18} color="white" /></View>}
                            <View style={[styles.bubble, msg.role === 'user' ? styles.bubbleUser : styles.bubbleAi]}>
                                <Text style={msg.role === 'user' ? styles.textUser : styles.textAi}>{msg.text}</Text>
                            </View>
                            {msg.role === 'user' && <View style={styles.avatarUser}><User size={18} color="white" /></View>}
                        </View>
                    ))}
                    {loading && <ActivityIndicator style={{ marginTop: 10 }} color="#6366f1" />}
                </ScrollView>

                {/* 底部输入区 */}
                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                    <View style={styles.footer}>
                        {/* 麦克风按钮 */}
                        <TouchableOpacity
                            onPressIn={startRecording}
                            onPressOut={stopRecording}
                            style={styles.micBtn}
                            activeOpacity={0.7}
                        >
                            <Mic size={24} color="#6366f1" />
                        </TouchableOpacity>

                        <TextInput
                            style={styles.input}
                            placeholder="按住麦克风说话..."
                            value={input}
                            onChangeText={setInput}
                            onSubmitEditing={handleSend}
                        />
                        <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
                            <Send size={18} color="white" />
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>

                {/* 录音时的全屏遮罩 */}
                <Modal transparent visible={isRecording} animationType="fade">
                    <View style={styles.recordingOverlay}>
                        <View style={styles.recordingBox}>
                            <Mic size={50} color="white" />
                            <Text style={styles.recordingText}>正在听...</Text>
                            <View style={styles.wave} />
                        </View>
                    </View>
                </Modal>

            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    header: { paddingVertical: 10, paddingHorizontal: 20, backgroundColor: 'white', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
    msgRow: { flexDirection: 'row', marginBottom: 20 },
    avatarAi: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#6366f1', alignItems: 'center', justifyContent: 'center', marginRight: 8 },
    avatarUser: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#1f2937', alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
    bubble: { padding: 14, borderRadius: 18, maxWidth: '75%' },
    bubbleAi: { backgroundColor: 'white', borderTopLeftRadius: 4, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 },
    bubbleUser: { backgroundColor: '#6366f1', borderTopRightRadius: 4 },
    textAi: { color: '#374151', fontSize: 15, lineHeight: 22 },
    textUser: { color: 'white', fontSize: 15, lineHeight: 22 },
    footer: { padding: 15, backgroundColor: 'white', flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#f3f4f6' },

    // 新增样式
    micBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#e0e7ff', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
    input: { flex: 1, backgroundColor: '#f3f4f6', borderRadius: 24, paddingHorizontal: 20, height: 44, fontSize: 16 },
    sendBtn: { marginLeft: 10, width: 44, height: 44, borderRadius: 22, backgroundColor: '#6366f1', alignItems: 'center', justifyContent: 'center' },

    // 录音遮罩样式
    recordingOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
    recordingBox: { width: 150, height: 150, backgroundColor: '#6366f1', borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
    recordingText: { color: 'white', marginTop: 15, fontSize: 16, fontWeight: 'bold' },
    wave: { position: 'absolute', width: 180, height: 180, borderRadius: 90, borderWidth: 4, borderColor: 'rgba(255,255,255,0.3)' }
});