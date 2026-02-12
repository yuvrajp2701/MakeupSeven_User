import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, StatusBar } from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import Colors from '../utils/Colors';
import WalletHeader from '../components/wallet/WalletHeader';
import ActionButtons from '../components/wallet/ActionButtons';
import ReferralTab from '../components/wallet/ReferralTab';
import HistoryItem from '../components/wallet/HistoryItem';

const WalletScreen = ({ navigation }: any) => {
    const [activeTab, setActiveTab] = useState('Earned');

    const historyData = [
        {
            id: '1',
            title: 'Instant Booking',
            date: '5 Dec 2024 • 2:30 PM',
            points: '+20',
            icon: 'flash-on',
            bgColor: '#FFF5E6',
            iconColor: '#FF9F29'
        },
        {
            id: '2',
            title: 'Review & Rating',
            date: '4 Dec 2024 • 6:45 PM',
            points: '+25',
            icon: 'star',
            bgColor: '#FFF8E1',
            iconColor: '#FFB300'
        },
        {
            id: '3',
            title: 'Customer Referral',
            date: '3 Dec 2024 • 11:20 AM',
            points: '+50',
            icon: 'group',
            bgColor: '#E0F2F1',
            iconColor: '#009688'
        },
        {
            id: '4',
            title: 'Combo Booking',
            date: '2 Dec 2024 • 3:15 PM',
            points: '+35',
            icon: 'calendar-today',
            bgColor: '#F3E5F5',
            iconColor: '#9C27B0'
        },
        {
            id: '5',
            title: 'Normal Booking',
            date: '1 Dec 2024 • 10:00 AM',
            points: '+15',
            icon: 'calendar-today',
            bgColor: '#F3E5F5',
            iconColor: '#9C27B0'
        },
    ];

    const redeemedHistoryData = [
        {
            id: '1',
            title: 'Booking Discount',
            date: '30 Nov 2024',
            points: '-500',
            savedLabel: 'Saved ₹50 off',
            icon: 'card-giftcard',
            bgColor: '#FFF3E0', // Light peach
            iconColor: '#E65100' // Orange
        },
        {
            id: '2',
            title: 'Bridal Package Discount',
            date: '25 Nov 2024',
            points: '-1000',
            savedLabel: 'Saved ₹100 off',
            icon: 'card-giftcard',
            bgColor: '#FFF3E0',
            iconColor: '#E65100'
        }
    ];

    const getHistoryData = () => {
        if (activeTab === 'Redeemed') return redeemedHistoryData;
        return historyData;
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F3EAFF" />
            <ScrollView showsVerticalScrollIndicator={false}>

                <View style={styles.headerWrapper}>
                    <WalletHeader />
                    <ActionButtons navigation={navigation} />
                </View>

                {/* Tabs Section */}
                <View style={styles.tabsContainer}>
                    <View style={styles.tabsWrapper}>
                        <TouchableOpacity
                            style={[styles.tab, activeTab === 'Earned' && styles.activeTab]}
                            onPress={() => setActiveTab('Earned')}
                        >
                            <Text style={[styles.tabText, activeTab === 'Earned' && styles.activeTabText]}>Earned</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.tab, activeTab === 'Redeemed' && styles.activeTab]}
                            onPress={() => setActiveTab('Redeemed')}
                        >
                            <Text style={[styles.tabText, activeTab === 'Redeemed' && styles.activeTabText]}>Redeemed</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.tab, activeTab === 'Referral' && styles.activeTab]}
                            onPress={() => setActiveTab('Referral')}
                        >
                            <Text style={[styles.tabText, activeTab === 'Referral' && styles.activeTabText]}>Referral</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Content Section */}
                {activeTab === 'Referral' ? (
                    <ReferralTab />
                ) : (
                    <View style={styles.historyContainer}>
                        <View style={styles.historyHeader}>
                            <Text style={styles.historyTitle}>
                                {activeTab === 'Redeemed' ? 'Redeemed History' : 'Earned History'}
                            </Text>
                            <MaterialIcons
                                name={activeTab === 'Redeemed' ? "card-giftcard" : "filter-list"}
                                size={20}
                                color={Colors.primary}
                            />
                        </View>

                        {getHistoryData().map((item: any) => (
                            <HistoryItem key={item.id} item={item} />
                        ))}
                    </View>
                )}

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    headerWrapper: {
        backgroundColor: '#F3EAFF',
        paddingBottom: 20,
    },
    tabsContainer: {
        paddingHorizontal: 20,
        marginTop: 20,
        marginBottom: 10,
    },
    tabsWrapper: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#EEE',
        padding: 4,
    },
    tab: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 8,
    },
    activeTab: {
        backgroundColor: '#EADDFF',
    },
    tabText: {
        fontSize: 14,
        color: '#888',
        fontWeight: '500',
    },
    activeTabText: {
        color: '#333',
        fontWeight: '600',
    },
    historyContainer: {
        paddingHorizontal: 20,
        marginTop: 10,
        paddingBottom: 20,
    },
    historyHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    historyTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
    },
});

export default WalletScreen;
