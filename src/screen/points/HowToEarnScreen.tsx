import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, StatusBar } from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import LinearGradient from 'react-native-linear-gradient';

const HowToEarnScreen = ({ navigation }: any) => {

    const renderPointsItem = (item: any) => (
        <View key={item.id} style={styles.pointsItem}>
            <View style={[styles.iconContainer, { backgroundColor: item.iconBg }]}>
                <MaterialIcons name={item.icon} size={24} color={item.iconColor} />
            </View>
            <View style={styles.itemContent}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemDesc}>{item.desc}</Text>
            </View>
            <View style={styles.pointsValueContainer}>
                <View style={[styles.pointsBadge, { backgroundColor: item.badgeColor }]}>
                    <Text style={styles.pointsValueText}>{item.points}</Text>
                </View>
                <Text style={styles.pointsLabel}>Points</Text>
            </View>
        </View>
    );

    const bookingPointsData = [
        {
            id: '1',
            title: 'Normal Booking',
            desc: 'Complete a regular booking',
            points: '+15',
            icon: 'calendar-today',
            iconBg: '#F3E5F5',
            iconColor: '#8E24AA',
            badgeColor: '#8E24AA'
        },
        {
            id: '2',
            title: 'Instant Booking',
            desc: 'Complete an urgent booking',
            points: '+20',
            icon: 'flash-on',
            iconBg: '#FFF3E0',
            iconColor: '#FF9800',
            badgeColor: '#FFA000'
        },
        {
            id: '3',
            title: 'Combo Booking',
            desc: 'Book multiple services',
            points: '+35',
            icon: 'shopping-bag',
            iconBg: '#E0F2F1',
            iconColor: '#009688',
            badgeColor: '#00C853'
        },
    ];

    const referralPointsData = [
        {
            id: '1',
            title: 'Signup via Referral',
            desc: 'When someone signs up using your code',
            points: '+20',
            icon: 'person-add',
            iconBg: '#F3E5F5',
            iconColor: '#8E24AA',
            badgeColor: '#8E24AA'
        },
        {
            id: '2',
            title: 'Customer Referral',
            desc: 'Refer a customer + their first booking',
            points: '+50',
            icon: 'group',
            iconBg: '#E0F2F1',
            iconColor: '#009688',
            badgeColor: '#00C853'
        },
        {
            id: '3',
            title: 'Artist Referral',
            desc: 'Refer an artist + their KYC complete',
            points: '+200',
            icon: 'verified',
            iconBg: '#FFF3E0',
            iconColor: '#FF9800',
            badgeColor: '#FFA000'
        },
        {
            id: '4',
            title: 'Artist → Customer Booking',
            desc: 'Earn points on every booking',
            points: '+30',
            icon: 'event',
            iconBg: '#FFEBEE',
            iconColor: '#F44336',
            badgeColor: '#EF5350'
        },
    ];

    const reviewPointsData = [
        {
            id: '1',
            title: 'Review & Rating',
            desc: 'Give a review after service',
            points: '+25',
            icon: 'star-border',
            iconBg: '#FFF3E0',
            iconColor: '#FF9800',
            badgeColor: '#FFA000'
        },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F3EAFF" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <MaterialIcons name="arrow-back" size={24} color="#5E35B1" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>How to earn points?</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Points Value Card */}
                <View style={styles.valueCard}>
                    <View style={styles.valueHeader}>
                        <MaterialIcons name="card-giftcard" size={20} color="#8E24AA" style={{ marginRight: 8 }} />
                        <Text style={styles.valueTitle}>Points Value</Text>
                    </View>

                    <LinearGradient
                        colors={['#7B1FA2', '#9C27B0']}
                        start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                        style={styles.mainConversionBox}
                    >
                        <View style={styles.conversionRow}>
                            <View style={styles.conversionItem}>
                                <Text style={styles.conversionBigText}>100</Text>
                                <Text style={styles.conversionLabel}>Points</Text>
                            </View>
                            <Text style={styles.equalsSign}>=</Text>
                            <View style={styles.conversionItem}>
                                <Text style={[styles.conversionBigText, { color: '#FFD700' }]}>₹10</Text>
                                <Text style={styles.conversionLabel}>Value</Text>
                            </View>
                        </View>
                    </LinearGradient>

                    <View style={styles.miniConversionRow}>
                        <View style={styles.miniConversionBox}>
                            <Text style={styles.miniLabel}>500 Points</Text>
                            <Text style={styles.miniValue}>₹50</Text>
                        </View>
                        <View style={styles.miniConversionBox}>
                            <Text style={styles.miniLabel}>1000 Points</Text>
                            <Text style={styles.miniValue}>₹100</Text>
                        </View>
                    </View>
                </View>

                {/* Booking Points Section */}
                <View style={styles.sectionHeader}>
                    <MaterialIcons name="calendar-today" size={16} color="#555" style={{ marginRight: 8 }} />
                    <Text style={styles.sectionTitle}>Booking Points</Text>
                </View>
                {bookingPointsData.map(renderPointsItem)}

                {/* Referral Points Section */}
                <View style={styles.sectionHeader}>
                    <MaterialIcons name="smartphone" size={16} color="#555" style={{ marginRight: 8 }} />
                    <Text style={styles.sectionTitle}>Referral Points</Text>
                </View>
                {referralPointsData.map(renderPointsItem)}

                {/* Review Points Section */}
                <View style={styles.sectionHeader}>
                    <MaterialIcons name="star" size={16} color="#FFB300" style={{ marginRight: 8 }} />
                    <Text style={styles.sectionTitle}>Review Points</Text>
                </View>
                {reviewPointsData.map(renderPointsItem)}

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: '#F3EAFF',
    },
    backButton: {
        width: 40,
        height: 40,
        backgroundColor: '#fff',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 1,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#8B5CF6',
        marginLeft: 20,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    valueCard: {
        backgroundColor: '#F3EAFF',
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: '#8B5CF6',
        marginBottom: 25,
    },
    valueHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 15,
    },
    valueTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    mainConversionBox: {
        borderRadius: 16,
        paddingVertical: 20,
        marginBottom: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },
    conversionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    conversionItem: {
        alignItems: 'center',
    },
    conversionBigText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 2,
    },
    conversionLabel: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.8)',
    },
    equalsSign: {
        fontSize: 24,
        color: '#fff',
        fontWeight: 'bold',
        marginHorizontal: 15,
        marginTop: -15, // Align with text
    },
    miniConversionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    miniConversionBox: {
        backgroundColor: '#fff',
        borderRadius: 12,
        paddingVertical: 10,
        width: '48%',
        alignItems: 'center',
    },
    miniLabel: {
        fontSize: 10,
        color: '#666',
        marginBottom: 2,
    },
    miniValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#8B5CF6',
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8F9FA', // Very light grey background for header strip
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 10,
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
    },
    pointsItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#F0F0F0',
        borderRadius: 16,
        padding: 15,
        marginBottom: 12,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    itemContent: {
        flex: 1,
    },
    itemTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    itemDesc: {
        fontSize: 12,
        color: '#757575',
    },
    pointsValueContainer: {
        alignItems: 'center',
    },
    pointsBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        marginBottom: 2,
        minWidth: 50,
        alignItems: 'center',
    },
    pointsValueText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },
    pointsLabel: {
        fontSize: 10,
        color: '#999',
    },
});

export default HowToEarnScreen;
