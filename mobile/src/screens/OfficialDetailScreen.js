import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { colors, spacing, typography } from '../theme';
import { getPartyColor, getPartyLabel } from '../data/mockOfficials';
import { getActionsByIds, getActionTypeLabel } from '../data/mockActions';

function ScoreBar({ value, color }) {
  return (
    <View style={styles.scoreBarTrack}>
      <View style={[styles.scoreBarFill, { width: `${value}%`, backgroundColor: color || colors.gold }]} />
    </View>
  );
}

function ActionItem({ action, userTags }) {
  const typeColors = {
    vote: colors.gold,
    statement: colors.blue,
    committee: colors.ink,
    sponsorship: '#2e7d32',
  };
  const isRelevant = userTags?.some((t) => action.tags.includes(t));

  return (
    <View style={[styles.actionItem, isRelevant && styles.actionItemHighlighted]}>
      <View style={styles.actionMeta}>
        <View style={[styles.typePill, { backgroundColor: typeColors[action.type] || colors.midGray }]}>
          <Text style={styles.typePillText}>{getActionTypeLabel(action.type).toUpperCase()}</Text>
        </View>
        <Text style={styles.actionDate}>{action.date}</Text>
        {action.verified && <Text style={styles.verifiedBadge}>✓ VERIFIED</Text>}
      </View>

      {action.billNumber && (
        <Text style={styles.billNumber}>{action.billNumber}</Text>
      )}

      <Text style={styles.actionTitle}>{action.title}</Text>
      <Text style={styles.actionDesc}>{action.description}</Text>

      <View style={styles.actionFooter}>
        {action.result && (
          <Text style={styles.actionResult}>Result: {action.result}</Text>
        )}
        {action.officialVote && (
          <View style={[styles.voteBadge, { backgroundColor: action.officialVote === 'Yes' ? '#2e7d32' : colors.red }]}>
            <Text style={styles.voteBadgeText}>Voted {action.officialVote}</Text>
          </View>
        )}
      </View>

      {action.sources.length > 0 && (
        <Text style={styles.sources}>Sources: {action.sources.join(' · ')}</Text>
      )}
    </View>
  );
}

export default function OfficialDetailScreen({ navigation, route }) {
  const { official, userProfile } = route.params;
  const userTags = userProfile?.tags || [];
  const actions = getActionsByIds(official.recentActions);
  const partyColor = getPartyColor(official.party);

  const attendanceRate = Math.round(
    ((official.totalVotes - official.missedVotes) / official.totalVotes) * 100
  );

  const matchingIssues = official.topIssues.filter((issue) => userTags.includes(issue));

  const formatFunding = (n) => {
    if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
    if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`;
    return `$${n}`;
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.paper} />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Nav */}
        <View style={styles.navBar}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>← Officials</Text>
          </TouchableOpacity>
        </View>

        {/* Profile hero */}
        <View style={styles.hero}>
          <View style={[styles.avatarLarge, { borderColor: partyColor }]}>
            <Text style={[styles.avatarInitialLarge, { color: partyColor }]}>
              {official.name.split(' ').map((n) => n[0]).join('')}
            </Text>
          </View>

          <Text style={styles.officialName}>{official.name}</Text>

          <View style={styles.badgeRow}>
            <View style={[styles.partyBadge, { backgroundColor: partyColor }]}>
              <Text style={styles.partyBadgeText}>{getPartyLabel(official.party)}</Text>
            </View>
            <Text style={styles.chamberText}>{official.chamber}</Text>
          </View>

          <Text style={styles.titleText}>{official.title} · {official.state}</Text>
          {official.district && (
            <Text style={styles.districtText}>District {official.district}</Text>
          )}

          {/* Committees */}
          <View style={styles.committees}>
            {official.committees.map((c) => (
              <View key={c} style={styles.committeeTag}>
                <Text style={styles.committeeTagText}>{c}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Score cards */}
        <View style={styles.scoreCards}>

          {/* Alignment */}
          <View style={styles.scoreCard}>
            <Text style={styles.scorecardLabel}>ALIGNMENT SCORE</Text>
            <Text style={[styles.scorecardValue, { color: colors.gold }]}>{official.alignmentScore}%</Text>
            <ScoreBar value={official.alignmentScore} color={colors.gold} />
            {matchingIssues.length > 0 && (
              <View style={styles.matchingIssues}>
                <Text style={styles.matchingLabel}>MATCHES YOUR INTERESTS</Text>
                <View style={styles.matchingTags}>
                  {matchingIssues.map((issue) => (
                    <View key={issue} style={styles.matchingTag}>
                      <Text style={styles.matchingTagText}>{issue}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
            <Text style={styles.scorecardNote}>Based on issue overlap with your profile</Text>
          </View>

          {/* Accountability */}
          <View style={styles.scoreCard}>
            <Text style={styles.scorecardLabel}>ACCOUNTABILITY SCORE</Text>
            <Text style={[styles.scorecardValue, { color: colors.ink }]}>{official.accountabilityScore}%</Text>
            <ScoreBar value={official.accountabilityScore} color={colors.ink} />
            <View style={styles.attendanceRow}>
              <Text style={styles.attendanceStat}>{attendanceRate}%</Text>
              <Text style={styles.attendanceLabel}>voting attendance</Text>
            </View>
            <Text style={styles.scorecardNote}>
              {official.totalVotes} votes · {official.missedVotes} missed
            </Text>
          </View>

          {/* Funding */}
          <View style={styles.scoreCard}>
            <Text style={styles.scorecardLabel}>CAMPAIGN FUNDING</Text>
            <Text style={[styles.scorecardValue, { color: colors.ink }]}>{formatFunding(official.totalFunding)}</Text>
            <Text style={styles.scorecardNote}>total raised this cycle</Text>

            <View style={styles.donorList}>
              {official.topDonors.map((donor, i) => (
                <View key={i} style={styles.donorRow}>
                  <View style={styles.donorRank}>
                    <Text style={styles.donorRankText}>{i + 1}</Text>
                  </View>
                  <View style={styles.donorInfo}>
                    <Text style={styles.donorName}>{donor.name}</Text>
                    <Text style={styles.donorIndustry}>{donor.industry}</Text>
                  </View>
                  <Text style={styles.donorAmount}>{formatFunding(donor.amount)}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Actions timeline */}
        <View style={styles.timelineSection}>
          <View style={styles.timelineHeader}>
            <Text style={styles.timelineLabel}>RECENT ACTIONS</Text>
            <Text style={styles.timelineCount}>{actions.length} on record</Text>
          </View>

          <View style={styles.timeline}>
            {actions.map((action) => (
              <ActionItem key={action.id} action={action} userTags={userTags} />
            ))}
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  scroll: { flex: 1 },

  navBar: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  backBtn: {},
  backText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    color: colors.midGray,
  },

  // Hero
  hero: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  avatarLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cream,
    marginBottom: spacing.md,
  },
  avatarInitialLarge: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 26,
  },
  officialName: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 26,
    color: colors.ink,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  partyBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: 1,
  },
  partyBadgeText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 10,
    color: colors.white,
    letterSpacing: 0.5,
  },
  chamberText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 12,
    color: colors.midGray,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  titleText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    color: colors.midGray,
    textAlign: 'center',
  },
  districtText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: colors.midGray,
  },
  committees: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  committeeTag: {
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: 2,
  },
  committeeTagText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: colors.midGray,
  },

  // Score cards
  scoreCards: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  scoreCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 2,
    padding: spacing.md,
  },
  scorecardLabel: {
    ...typography.label,
    marginBottom: spacing.xs,
  },
  scorecardValue: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 36,
    lineHeight: 44,
  },
  scoreBarTrack: {
    height: 4,
    backgroundColor: colors.lightGray,
    borderRadius: 2,
    marginVertical: spacing.sm,
    overflow: 'hidden',
  },
  scoreBarFill: {
    height: 4,
    borderRadius: 2,
  },
  scorecardNote: {
    ...typography.caption,
    marginTop: spacing.xs,
  },

  // Alignment extras
  matchingIssues: {
    marginTop: spacing.sm,
  },
  matchingLabel: {
    ...typography.label,
    fontSize: 9,
    color: colors.gold,
    marginBottom: spacing.xs,
  },
  matchingTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  matchingTag: {
    backgroundColor: '#fdf8ec',
    borderWidth: 1,
    borderColor: colors.gold,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 2,
  },
  matchingTagText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 10,
    color: colors.gold,
    letterSpacing: 0.3,
  },

  // Accountability extras
  attendanceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  attendanceStat: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 18,
    color: colors.ink,
  },
  attendanceLabel: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: colors.midGray,
  },

  // Donor list
  donorList: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  donorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  donorRank: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  donorRankText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 11,
    color: colors.midGray,
  },
  donorInfo: {
    flex: 1,
  },
  donorName: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 12,
    color: colors.ink,
  },
  donorIndustry: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 10,
    color: colors.midGray,
  },
  donorAmount: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 13,
    color: colors.ink,
  },

  // Timeline
  timelineSection: {
    marginBottom: spacing.xxxl,
  },
  timelineHeader: {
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
  timelineLabel: {
    ...typography.label,
  },
  timelineCount: {
    ...typography.caption,
  },
  timeline: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  actionItem: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 2,
    padding: spacing.md,
  },
  actionItemHighlighted: {
    borderLeftWidth: 3,
    borderLeftColor: colors.gold,
  },
  actionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.xs,
    flexWrap: 'wrap',
  },
  typePill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 1,
  },
  typePillText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 8,
    color: colors.white,
    letterSpacing: 0.5,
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
  billNumber: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    color: colors.gold,
    letterSpacing: 0.5,
    marginBottom: 3,
  },
  actionTitle: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 14,
    color: colors.ink,
    lineHeight: 20,
    marginBottom: spacing.xs,
  },
  actionDesc: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: colors.midGray,
    lineHeight: 19,
  },
  actionFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  actionResult: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    color: colors.ink,
    flex: 1,
  },
  voteBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 1,
  },
  voteBadgeText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 10,
    color: colors.white,
    letterSpacing: 0.3,
  },
  sources: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 10,
    color: colors.midGray,
    marginTop: spacing.xs,
    fontStyle: 'italic',
  },
});
