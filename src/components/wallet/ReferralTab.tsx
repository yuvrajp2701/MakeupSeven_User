import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';

const ReferralTab = () => {
    const referralData = [
        {
            id: '1',
            name: 'Anjali S.',
            role: 'Customer',
            status: 'First Booking Done',
            statusColor: '#E8F5E9',
            statusTextColor: '#2E7D32',
            points: '+50',
            initials: 'A',
            avatarColor: '#8E24AA'
        },
        {
            id: '2',
            name: 'Rahul K.',
            role: 'Artist',
            status: 'KYC Done',
            statusColor: '#E8F5E9',
            statusTextColor: '#2E7D32',
            points: '+200',
            initials: 'R',
            avatarColor: '#5E35B1'
        },
        {
            id: '3',
            name: 'Sneha M.',
            role: 'Customer',
            status: 'Pending First Booking',
            statusColor: '#FFF3E0',
            statusTextColor: '#E65100',
            points: '-',
            initials: 'S',
            avatarColor: '#8E24AA'
        },
        {
            id: '4',
            name: 'Neha P.',
            role: 'Student',
            status: 'Signed Up',
            statusColor: '#E8F5E9',
            statusTextColor: '#2E7D32',
            points: '+20',
            initials: 'N',
            avatarColor: '#8E24AA'
        }
    ];

    return (
        <View style={styles.referralContainer}>
            <Text style={styles.sectionTitle}>Referral Status</Text>

            <View style={styles.referCard}>
                <View style={styles.referCardHeader}>
                    <View>
                        <Text style={styles.referCardTitle}>Refer & Earn</Text>
                        <Text style={styles.referCardDesc}>Invite friends and get ₹100 per referral</Text>
                    </View>
                    <View style={styles.giftIconCircle}>
                        <MaterialIcons name="card-giftcard" size={24} color="#555" />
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

            <View style={styles.invitedHeader}>
                <Text style={styles.invitedTitle}>Invited Users</Text>
                <View style={styles.countBadge}>
                    <Text style={styles.countBadgeText}>4 people</Text>
                </View>
            </View>

            {referralData.map((user) => (
                <View key={user.id} style={styles.userItem}>
                    <View style={[styles.avatar, { backgroundColor: user.avatarColor }]}>
                        <Text style={styles.avatarText}>{user.initials}</Text>
                    </View>
                    <View style={styles.userInfo}>
                        <Text style={styles.userName}>{user.name}</Text>
                        <Text style={styles.userRole}>{user.role}</Text>
                        <View style={[styles.statusBadge, { backgroundColor: user.statusColor }]}>
                            <Text style={[styles.statusText, { color: user.statusTextColor }]}>{user.status}</Text>
                        </View>
                    </View>
                    <View style={styles.userPoints}>
                        {user.points === '-' ? (
                            <View style={styles.pointsPlaceholder}>
                                <Text style={styles.pointsPlaceholderText}>-</Text>
                            </View>
                        ) : (
                            <View style={styles.pointsBadge}>
                                <Text style={styles.pointsBadgeText}>{user.points}</Text>
                            </View>
                        )}
                        <Text style={styles.pointsLabel}>Points</Text>
                    </View>
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    referralContainer: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: 10,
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
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    referCardDesc: {
        fontSize: 12,
        color: '#333',
        maxWidth: 200,
    },
    giftIconCircle: {
        width: 36,
        height: 36,
        backgroundColor: '#F3E5F5',
        borderRadius: 18,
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
        fontSize: 16,
        fontWeight: '600',
    },
    invitedHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
        marginTop: 5,
    },
    invitedTitle: {
        fontSize: 12,
        color: '#666',
    },
    countBadge: {
        backgroundColor: '#F3E5F5',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    countBadgeText: {
        fontSize: 12,
        color: '#8B5CF6',
        fontWeight: '600',
    },
    userItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    avatarText: {
        fontSize: 18,
        color: '#fff',
        fontWeight: '600',
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: 2,
    },
    userRole: {
        fontSize: 11,
        color: '#888',
        marginBottom: 6,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    statusText: {
        fontSize: 10,
        fontWeight: '600',
    },
    userPoints: {
        alignItems: 'center',
    },
    pointsPlaceholder: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: '#F5F5F5',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 4,
    },
    pointsPlaceholderText: {
        color: '#888',
        fontWeight: 'bold',
    },
    pointsBadge: {
        backgroundColor: '#E8F5E9',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 20,
        marginBottom: 4,
    },
    pointsBadgeText: {
        color: '#2E7D32',
        fontWeight: 'bold',
        fontSize: 14,
    },
    pointsLabel: {
        fontSize: 10,
        color: '#888',
    },
});

export default ReferralTab;
