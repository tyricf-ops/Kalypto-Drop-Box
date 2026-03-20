import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { colors, spacing, typography } from '../theme';
import { mockOfficials, getPartyColor, getPartyLabel } from '../data/mockOfficials';
import { mockActions } from '../data/mockActions';

const PARTY_FILTERS = ['All', 'D', 'R', 'I'];
const SORT_OPTIONS = [
  { key: 'alignment', label: 'Alignment' },
  { key: 'accountability', label: 'Accountability' },
  { key: 'funding', label: 'Funding' },
  { key: 'name', label: 'Name' },
];

function ScoreBadge({ score, color }) {
  return (
    <View style={[styles.scoreBadge, { borderColor: color || colors.gold }]}>
      <Text style={[styles.scoreValue, { color: color || colors.gold }]}>{score}</Text>
    </View>
  );
}

function OfficialCard({ official, onPress, userTags }) {
  const partyColor = getPartyColor(official.party);
  const hasMatch = userTags?.some((t) => official.topIssues.includes(t));

  return (
    <TouchableOpacity style={styles.officialCard} onPress={onPress} activeOpacity={0.7}>
      {hasMatch && <View style={styles.matchIndicator} />}

      <View style={styles.cardHeader}>
        {/* Avatar placeholder */}
        <View style={[styles.avatar, { borderColor: partyColor }]}>
          <Text style={[styles.avatarInitial, { color: partyColor }]}>
            {official.name.split(' ').map((n) => n[0]).join('')}
          </Text>
        </View>

        <View style={styles.cardInfo}>
          <Text style={styles.officialName}>{official.name}</Text>
          <Text style={styles.officialTitle}>{official.title}</Text>
          <View style={styles.tagRow}>
            <View style={[styles.partyTag, { backgroundColor: partyColor }]}>
              <Text style={styles.partyTagText}>{getPartyLabel(official.party)}</Text>
            </View>
            <Text style={styles.stateText}>{official.state}</Text>
            {official.district && (
              <Text style={styles.districtText}>{official.district}</Text>
            )}
          </View>
        </View>

        <Text style={styles.chevron}>›</Text>
      </View>

      <View style={styles.cardDivider} />

      <View style={styles.cardScores}>
        <View style={styles.scoreItem}>
          <Text style={styles.scoreLabel}>ALIGNMENT</Text>
          <Text style={[styles.scoreNum, { color: colors.gold }]}>{official.alignmentScore}%</Text>
        </View>
        <View style={styles.scoreSep} />
        <View style={styles.scoreItem}>
          <Text style={styles.scoreLabel}>ACCOUNTABILITY</Text>
          <Text style={[styles.scoreNum, { color: colors.ink }]}>{official.accountabilityScore}%</Text>
        </View>
        <View style={styles.scoreSep} />
        <View style={styles.scoreItem}>
          <Text style={styles.scoreLabel}>TOP DONOR</Text>
          <Text style={styles.donorText} numberOfLines={1}>{official.topDonors[0].name}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function DashboardScreen({ navigation, route }) {
  const userProfile = route?.params?.userProfile;
  const [search, setSearch] = useState('');
  const [partyFilter, setPartyFilter] = useState('All');
  const [sortBy, setSortBy] = useState('alignment');

  const userTags = userProfile?.tags || [];

  // Filter & sort
  const filtered = mockOfficials
    .filter((o) => {
      const q = search.toLowerCase();
      const matchesSearch = !q ||
        o.name.toLowerCase().includes(q) ||
        o.state.toLowerCase().includes(q) ||
        o.committees.some((c) => c.toLowerCase().includes(q));
      const matchesParty = partyFilter === 'All' || o.party === partyFilter;
      return matchesSearch && matchesParty;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'alignment': return b.alignmentScore - a.alignmentScore;
        case 'accountability': return b.accountabilityScore - a.accountabilityScore;
        case 'funding': return b.totalFunding - a.totalFunding;
        case 'name': return a.name.localeCompare(b.name);
        default: return 0;
      }
    });

  // Recent relevant actions
  const recentActions = mockActions
    .filter((a) => !userTags.length || a.tags.some((t) => userTags.includes(t)))
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.paper} />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerLogo}>POLARIS</Text>
          {userProfile ? (
            <TouchableOpacity style={styles.profileBadge} onPress={() => navigation.navigate('Survey')}>
              <Text style={styles.profileBadgeText}>● PROFILE ACTIVE</Text>
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Profile summary */}
        {userProfile && userTags.length > 0 && (
          <View style={styles.profileBanner}>
            <Text style={styles.profileBannerLabel}>YOUR INTERESTS</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tagScroll}>
              {userTags.slice(0, 8).map((tag) => (
                <View key={tag} style={styles.interestTag}>
                  <Text style={styles.interestTagText}>{tag}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Search */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name, state, or committee..."
            placeholderTextColor={colors.midGray}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Text style={styles.clearSearch}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Party filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow} contentContainerStyle={styles.filterContent}>
          {PARTY_FILTERS.map((p) => (
            <TouchableOpacity
              key={p}
              style={[styles.filterPill, partyFilter === p && styles.filterPillActive]}
              onPress={() => setPartyFilter(p)}
            >
              <Text style={[styles.filterPillText, partyFilter === p && styles.filterPillTextActive]}>
                {p === 'D' ? 'Democrat' : p === 'R' ? 'Republican' : p === 'I' ? 'Independent' : p}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Sort */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.sortRow} contentContainerStyle={styles.filterContent}>
          {SORT_OPTIONS.map((s) => (
            <TouchableOpacity
              key={s.key}
              style={[styles.sortPill, sortBy === s.key && styles.sortPillActive]}
              onPress={() => setSortBy(s.key)}
            >
              <Text style={[styles.sortPillText, sortBy === s.key && styles.sortPillTextActive]}>
                {s.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Officials list */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>OFFICIALS</Text>
          <Text style={styles.resultCount}>{filtered.length} shown</Text>
        </View>

        <View style={styles.officialsList}>
          {filtered.map((official) => (
            <OfficialCard
              key={official.id}
              official={official}
              userTags={userTags}
              onPress={() => navigation.navigate('OfficialDetail', { official, userProfile })}
            />
          ))}
          {filtered.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No officials match your search.</Text>
            </View>
          )}
        </View>

        {/* Activity feed */}
        {recentActions.length > 0 && (
          <View style={styles.activitySection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionLabel}>RECENT ACTIVITY</Text>
              {userProfile && <Text style={styles.matchedNote}>matched to your profile</Text>}
            </View>

            {recentActions.map((action) => (
              <View key={action.id} style={styles.actionCard}>
                <View style={styles.actionMeta}>
                  <Text style={styles.actionType}>{action.type.toUpperCase()}</Text>
                  <Text style={styles.actionDate}>{action.date}</Text>
                  {action.verified && <Text style={styles.verifiedBadge}>✓ VERIFIED</Text>}
                </View>
                <Text style={styles.actionTitle}>{action.title}</Text>
                <Text style={styles.actionDesc} numberOfLines={3}>{action.description}</Text>
                {action.result && (
                  <Text style={styles.actionResult}>{action.result}</Text>
                )}
              </View>
            ))}
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  scroll: { flex: 1 },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 2,
    borderBottomColor: colors.ink,
  },
  headerLogo: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 20,
    letterSpacing: 4,
    color: colors.ink,
  },
  profileBadge: {
    backgroundColor: colors.ink,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 2,
  },
  profileBadgeText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 9,
    letterSpacing: 1,
    color: colors.gold,
  },

  // Profile banner
  profileBanner: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.cream,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  profileBannerLabel: {
    ...typography.label,
    marginBottom: spacing.xs,
  },
  tagScroll: { flexDirection: 'row' },
  interestTag: {
    backgroundColor: colors.ink,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    marginRight: spacing.xs,
    borderRadius: 2,
  },
  interestTagText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 10,
    color: colors.gold,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },

  // Search
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 2,
    height: 44,
    gap: spacing.xs,
  },
  searchIcon: {
    fontSize: 16,
    color: colors.midGray,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    color: colors.ink,
  },
  clearSearch: {
    fontSize: 14,
    color: colors.midGray,
  },

  // Filters
  filterRow: {
    marginTop: spacing.sm,
  },
  sortRow: {
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
  },
  filterContent: {
    paddingHorizontal: spacing.lg,
    gap: spacing.xs,
  },
  filterPill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 2,
    marginRight: spacing.xs,
  },
  filterPillActive: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  filterPillText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    color: colors.midGray,
    letterSpacing: 0.3,
  },
  filterPillTextActive: {
    color: colors.paper,
  },
  sortPill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 2,
    marginRight: spacing.xs,
  },
  sortPillActive: {
    backgroundColor: colors.gold,
    borderColor: colors.gold,
  },
  sortPillText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    color: colors.midGray,
    letterSpacing: 0.3,
  },
  sortPillTextActive: {
    color: colors.ink,
  },

  // Section header
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
    backgroundColor: colors.cream,
  },
  sectionLabel: {
    ...typography.label,
  },
  resultCount: {
    ...typography.caption,
  },
  matchedNote: {
    ...typography.caption,
    color: colors.gold,
  },

  // Official cards
  officialsList: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  officialCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },
  matchIndicator: {
    height: 3,
    backgroundColor: colors.gold,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.sm,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cream,
  },
  avatarInitial: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 14,
  },
  cardInfo: {
    flex: 1,
  },
  officialName: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 15,
    color: colors.ink,
  },
  officialTitle: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: colors.midGray,
    marginBottom: 4,
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  partyTag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 1,
  },
  partyTagText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 9,
    color: colors.white,
    letterSpacing: 0.5,
  },
  stateText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: colors.midGray,
  },
  districtText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: colors.midGray,
  },
  chevron: {
    fontSize: 22,
    color: colors.lightGray,
  },
  cardDivider: {
    height: 1,
    backgroundColor: colors.lightGray,
    marginHorizontal: spacing.md,
  },
  cardScores: {
    flexDirection: 'row',
    padding: spacing.md,
  },
  scoreItem: {
    flex: 1,
    alignItems: 'center',
  },
  scoreSep: {
    width: 1,
    backgroundColor: colors.lightGray,
    marginVertical: 2,
  },
  scoreLabel: {
    ...typography.label,
    fontSize: 9,
    marginBottom: 2,
  },
  scoreNum: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 17,
  },
  donorText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 10,
    color: colors.midGray,
    textAlign: 'center',
    marginTop: 2,
  },

  // Empty state
  emptyState: {
    paddingVertical: spacing.xxl,
    alignItems: 'center',
  },
  emptyStateText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    color: colors.midGray,
  },

  // Activity feed
  activitySection: {
    marginBottom: spacing.xxl,
  },
  actionCard: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 2,
    padding: spacing.md,
  },
  actionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  actionType: {
    ...typography.label,
    fontSize: 9,
    color: colors.gold,
  },
  actionDate: {
    ...typography.caption,
    fontSize: 10,
  },
  verifiedBadge: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 9,
    color: '#2e7d32',
    letterSpacing: 0.5,
  },
  actionTitle: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 13,
    color: colors.ink,
    marginBottom: spacing.xs,
    lineHeight: 18,
  },
  actionDesc: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: colors.midGray,
    lineHeight: 18,
  },
  actionResult: {
    marginTop: spacing.xs,
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    color: colors.ink,
    letterSpacing: 0.3,
  },

  // Score badge
  scoreBadge: {
    borderWidth: 1,
    borderRadius: 2,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
  },
  scoreValue: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 13,
  },
});
