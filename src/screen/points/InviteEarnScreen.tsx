import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, StatusBar, Image, FlatList, DimensionValue } from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';

const InviteEarnScreen = ({ navigation }: any) => {

    const breakdownData = [
        {
            id: '1',
            points: '+20',
            icon: 'person-add',
            title: 'Signup via Referral',
            desc: 'When someone signs up using your code',
            width: '48%',
            iconColor: '#8B5CF6',
            iconBg: '#EDE7F6'
        },
        {
            id: '2',
            points: '+200',
            icon: 'verified',
            title: 'Artist Referral',
            desc: 'Refer an artist + their KYC complete',
            width: '48%',
            iconColor: '#FF9800',
            iconBg: '#FFF3E0'
        },
        {
            id: '3',
            points: '+50',
            icon: 'event-available',
            title: 'Customer Referral',
            desc: 'Refer a customer + their first booking',
            width: '48%',
            iconColor: '#00C853',
            iconBg: '#E8F5E9'
        },
        {
            id: '4',
            points: '+30',
            icon: 'card-giftcard',
            title: 'Artist → Customer Booking',
            desc: 'Get points on every booking',
            width: '48%',
            iconColor: '#F44336',
            iconBg: '#FFEBEE'
        },
    ];

    const referralsList = [
        {
            id: '1',
            name: 'Anjali Sharma',
            phone: '+91 98765****',
            role: 'Customer',
            points: '+50',
            status: 'First Booking Done',
            statusColor: '#E8F5E9',
            statusTextColor: '#2E7D32',
            statusIcon: 'check-circle-outline',
            image: 'https://randomuser.me/api/portraits/women/44.jpg'
        },
        {
            id: '2',
            name: 'Rahul Kumar',
            phone: '+91 98234****',
            role: 'Artist',
            points: '+200',
            status: 'KYC Done',
            statusColor: '#E8F5E9',
            statusTextColor: '#2E7D32',
            statusIcon: 'check-circle-outline',
            image: 'https://randomuser.me/api/portraits/men/32.jpg'
        },
        {
            id: '3',
            name: 'Sneha Mehta',
            phone: '+91 99876****',
            role: 'Customer',
            points: 'Pending',
            status: 'Pending First Booking',
            statusColor: '#FFF3E0',
            statusTextColor: '#E65100',
            statusIcon: 'schedule',
            image: 'https://randomuser.me/api/portraits/women/68.jpg',
            isPending: true
        },
        {
            id: '4',
            name: 'Neha Patel',
            phone: '+91 97654****',
            role: 'Student',
            points: '+20',
            status: 'Signed Up',
            statusColor: '#E8F5E9',
            statusTextColor: '#2E7D32',
            statusIcon: 'check-circle-outline',
            image: 'https://randomuser.me/api/portraits/women/17.jpg'
        },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F3EAFF" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <MaterialIcons name="arrow-back" size={24} color="#5E35B1" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Invite & Earn</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Refer Card */}
                <View style={styles.referCard}>
                    <View style={styles.referCardHeader}>
                        <View>
                            <Text style={styles.referCardTitle}>Refer & Earn</Text>
                            <Text style={styles.referCardDesc}>Invite friends and get ₹100 per referral</Text>
                        </View>
                        <View style={styles.giftIconCircle}>
                            <MaterialIcons name="card-giftcard" size={20} color="#333" />
                        </View>
                    </View>

                    <View style={styles.inviteCodeContainer}>
                        <View>
                            <Text style={styles.inviteCodeLabel}>Your Invite Code</Text>
                            <Text style={styles.inviteCodeValue}>BEAUTY2025</Text>
                        </View>
                        <TouchableOpacity>
                            <MaterialIcons name="content-copy" size={24} color="#555" />
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity style={styles.inviteButton}>
                        <Text style={styles.inviteButtonText}>Invite friends</Text>
                    </TouchableOpacity>
                </View>

                {/* How It Works */}
                <View style={styles.howItWorksCard}>
                    <View style={styles.howHeader}>
                        <View style={styles.howIconBg}>
                            <MaterialIcons name="card-giftcard" size={20} color="#fff" />
                        </View>
                        <Text style={styles.howTitle}>How It Works?</Text>
                    </View>

                    <View style={styles.stepRow}>
                        <View style={styles.stepCircle}><Text style={styles.stepText}>1</Text></View>
                        <Text style={styles.stepDesc}>Share your code with friends</Text>
                    </View>
                    <View style={styles.stepLine} />

                    <View style={styles.stepRow}>
                        <View style={styles.stepCircle}><Text style={styles.stepText}>2</Text></View>
                        <Text style={styles.stepDesc}>Friends sign up and enter the code</Text>
                    </View>
                    <View style={styles.stepLine} />

                    <View style={styles.stepRow}>
                        <View style={styles.stepCircle}><Text style={styles.stepText}>3</Text></View>
                        <Text style={styles.stepDesc}>When friend completes first action (booking/KYC/course)</Text>
                    </View>
                    <View style={styles.stepLine} />

                    <View style={styles.stepRow}>
                        <View style={[styles.stepCircle, { backgroundColor: '#00C853' }]}><MaterialIcons name="check" size={14} color="#fff" /></View>
                        <Text style={styles.stepDesc}>Both of you get points! 🎉</Text>
                    </View>
                </View>

                {/* Points Breakdown */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Points Breakdown</Text>
                    <MaterialIcons name="trending-up" size={20} color="#8B5CF6" />
                </View>

                <View style={styles.breakdownGrid}>
                    {breakdownData.map((item) => (
                        <View key={item.id} style={[styles.breakdownCard, { width: item.width as DimensionValue }]}>
                            <View style={[styles.breakdownIcon, { backgroundColor: item.iconBg }]}>
                                <MaterialIcons name={item.icon as any} size={20} color={item.iconColor} />
                            </View>
                            <Text style={[styles.breakdownPoints, { color: item.iconColor }]}>{item.points}</Text>
                            <Text style={styles.breakdownLabel}>Points</Text>
                            <Text style={styles.breakdownTitle}>{item.title}</Text>
                            <Text style={styles.breakdownDesc}>{item.desc}</Text>
                        </View>
                    ))}
                </View>

                {/* Your Referrals */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Your Referrals</Text>
                    <View style={styles.invitedBadge}>
                        <Text style={styles.invitedBadgeText}>4 invited</Text>
                    </View>
                </View>

                {referralsList.map((item) => (
                    <View key={item.id} style={styles.referralItem}>
                        <Image source={{ uri: item.image }} style={styles.referralImage} />
                        <View style={styles.referralInfo}>
                            <Text style={styles.referralName}>{item.name}</Text>
                            <Text style={styles.referralRole}>{item.phone} • {item.role}</Text>
                            <View style={[styles.statusTag, { backgroundColor: item.statusColor }]}>
                                <MaterialIcons name={item.statusIcon as any} size={12} color={item.statusTextColor} style={{ marginRight: 4 }} />
                                <Text style={[styles.statusTagText, { color: item.statusTextColor }]}>{item.status}</Text>
                            </View>
                        </View>
                        <View style={styles.referralPoints}>
                            {item.isPending ? (
                                <View style={styles.pendingBadge}>
                                    <Text style={styles.pendingText}>Pending</Text>
                                </View>
                            ) : (
                                <>
                                    <Text style={styles.pointsValue}>{item.points}</Text>
                                    <Text style={styles.pointsLabel}>Points</Text>
                                </>
                            )}
                        </View>
                    </View>
                ))}

                {/* Total Earnings Card */}
                <View style={styles.earningsCard}>
                    <View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
                            <MaterialIcons name="trending-up" size={16} color="#2E7D32" />
                            <Text style={styles.earningsTitle}>Total Referral Earnings</Text>
                        </View>
                        <Text style={styles.earningsAmount}>+470</Text>
                        <Text style={styles.earningsSub}>Points • ≈ ₹47 value</Text>
                    </View>
                    <View style={styles.earningsIconBg}>
                        <MaterialIcons name="groups" size={32} color="#fff" />
                    </View>
                </View>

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
    referCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#8B5CF6',
        borderStyle: 'dashed',
        padding: 20,
        marginBottom: 20,
    },
    referCardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    referCardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    referCardDesc: {
        fontSize: 11,
        color: '#333',
        maxWidth: 220,
    },
    giftIconCircle: {
        width: 32,
        height: 32,
        backgroundColor: '#F3E5F5',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    inviteCodeContainer: {
        backgroundColor: '#F3EAFF',
        borderRadius: 10,
        padding: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    inviteCodeLabel: {
        fontSize: 10,
        color: '#666',
        marginBottom: 2,
    },
    inviteCodeValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        letterSpacing: 0.5,
    },
    inviteButton: {
        backgroundColor: '#8B5CF6',
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
    },
    inviteButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    howItWorksCard: {
        backgroundColor: '#F3EAFF',
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: '#8B5CF6',
        marginBottom: 25,
    },
    howHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    howIconBg: {
        backgroundColor: '#8B5CF6',
        padding: 6,
        borderRadius: 8,
        marginRight: 10,
    },
    howTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    stepRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 4,
    },
    stepCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#8B5CF6',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        zIndex: 1,
    },
    stepText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    stepDesc: {
        fontSize: 12,
        color: '#555',
        flex: 1,
    },
    stepLine: {
        width: 2,
        height: 14,
        backgroundColor: '#D1C4E9',
        marginLeft: 11, // align with circle center
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    breakdownGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    breakdownCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 15,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    breakdownIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    breakdownPoints: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 2,
    },
    breakdownLabel: {
        fontSize: 10,
        color: '#888',
        marginBottom: 6,
    },
    breakdownTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    breakdownDesc: {
        fontSize: 10,
        color: '#666',
        lineHeight: 14,
    },
    invitedBadge: {
        backgroundColor: '#8B5CF6',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    invitedBadgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '600',
    },
    referralItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    referralImage: {
        width: 48,
        height: 48,
        borderRadius: 24,
        marginRight: 15,
    },
    referralInfo: {
        flex: 1,
    },
    referralName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: 2,
    },
    referralRole: {
        fontSize: 10,
        color: '#888',
        marginBottom: 6,
    },
    statusTag: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    statusTagText: {
        fontSize: 10,
        fontWeight: '600',
    },
    referralPoints: {
        alignItems: 'flex-end',
    },
    pointsValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2E7D32',
    },
    pointsLabel: {
        fontSize: 10,
        color: '#888',
    },
    pendingBadge: {
        backgroundColor: '#F5F5F5',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    pendingText: {
        fontSize: 10,
        color: '#999',
    },
    earningsCard: {
        backgroundColor: '#E8F5E9',
        borderRadius: 16,
        padding: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
        borderWidth: 1,
        borderColor: '#C8E6C9',
    },
    earningsTitle: {
        fontSize: 12,
        color: '#2E7D32',
        fontWeight: '600',
        marginLeft: 6,
    },
    earningsAmount: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#1B5E20',
        marginVertical: 4,
    },
    earningsSub: {
        fontSize: 12,
        color: '#2E7D32',
        fontWeight: '500',
    },
    earningsIconBg: {
        backgroundColor: '#00C853',
        width: 56,
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default InviteEarnScreen;
