import React, { useState } from 'react';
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
import { mockPromises, getStatusLabel, getStatusColor } from '../data/mockPromises';
import { mockOfficials, getPartyColor } from '../data/mockOfficials';

const STATUS_FILTERS = ['All', 'kept', 'partial', 'in-progress', 'broken'];

const STATS = {
  total: mockPromises.length,
  kept: mockPromises.filter((p) => p.status === 'kept').length,
  partial: mockPromises.filter((p) => p.status === 'partial').length,
  inProgress: mockPromises.filter((p) => p.status === 'in-progress').length,
  broken: mockPromises.filter((p) => p.status === 'broken').length,
};

function PromiseCard({ promise, onOfficialPress }) {
  const statusColor = getStatusColor(promise.status);
  const partyColor = getPartyColor(promise.party);

  return (
    <View style={[styles.promiseCard, { borderLeftColor: statusColor, borderLeftWidth: 3 }]}>

      {/* Official + status */}
      <View style={styles.promiseHeader}>
        <TouchableOpacity style={styles.officialLink} onPress={onOfficialPress}>
          <View style={[styles.partyDot, { backgroundColor: partyColor }]} />
          <Text style={styles.officialName}>{promise.officialName}</Text>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>

        <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
          <Text style={styles.statusBadgeText}>{getStatusLabel(promise.status).toUpperCase()}</Text>
        </View>
      </View>

      {/* Promise quote */}
      <Text style={styles.promiseQuote}>"{promise.promise}"</Text>

      {/* Evidence */}
      <View style={styles.evidenceBox}>
        <Text style={styles.evidenceLabel}>EVIDENCE</Text>
        <Text style={styles.evidenceText}>{promise.evidence}</Text>
      </View>

      {/* Footer */}
      <View style={styles.promiseFooter}>
        <Text style={styles.footerDate}>Updated {promise.updatedDate}</Text>
        <Text style={styles.footerSources}>{promise.sources.join(' · ')}</Text>
      </View>
    </View>
  );
}

export default function AccountabilityScreen({ navigation }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [officialFilter, setOfficialFilter] = useState('All');

  const officials = ['All', ...new Set(mockPromises.map((p) => p.officialName))];

  const filtered = mockPromises.filter((p) => {
    const matchStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchOfficial = officialFilter === 'All' || p.officialName === officialFilter;
    return matchStatus && matchOfficial;
  });

  const handleOfficialPress = (promise) => {
    const official = mockOfficials.find((o) => o.id === promise.officialId);
    if (official) {
      navigation.navigate('OfficialDetail', { official, userProfile: null });
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.paper} />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerLogo}>POLARIS</Text>
          <Text style={styles.headerTitle}>Accountability</Text>
        </View>

        {/* Intro */}
        <View style={styles.intro}>
          <Text style={styles.introTitle}>Promise Tracker</Text>
          <Text style={styles.introBody}>
            We track campaign promises against actual legislative behavior. Every entry is sourced to primary records.
          </Text>
        </View>

        {/* Stats bar */}
        <View style={styles.statsBar}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{STATS.total}</Text>
            <Text style={styles.statLabel}>TRACKED</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: '#2e7d32' }]}>{STATS.kept}</Text>
            <Text style={styles.statLabel}>KEPT</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.gold }]}>{STATS.partial}</Text>
            <Text style={styles.statLabel}>PARTIAL</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.blue }]}>{STATS.inProgress}</Text>
            <Text style={styles.statLabel}>IN PROG</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.red }]}>{STATS.broken}</Text>
            <Text style={styles.statLabel}>BROKEN</Text>
          </View>
        </View>

        {/* Status filters */}
        <View style={styles.filterSection}>
          <Text style={styles.filterSectionLabel}>FILTER BY STATUS</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
            {STATUS_FILTERS.map((s) => (
              <TouchableOpacity
                key={s}
                style={[
                  styles.filterPill,
                  statusFilter === s && styles.filterPillActive,
                  statusFilter === s && s !== 'All' && { backgroundColor: getStatusColor(s), borderColor: getStatusColor(s) },
                ]}
                onPress={() => setStatusFilter(s)}
              >
                <Text style={[
                  styles.filterPillText,
                  statusFilter === s && styles.filterPillTextActive,
                ]}>
                  {s === 'All' ? 'All' : getStatusLabel(s)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Official filter */}
        <View style={styles.filterSection}>
          <Text style={styles.filterSectionLabel}>FILTER BY OFFICIAL</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
            {officials.map((name) => (
              <TouchableOpacity
                key={name}
                style={[styles.filterPill, officialFilter === name && styles.filterPillActive]}
                onPress={() => setOfficialFilter(name)}
              >
                <Text style={[
                  styles.filterPillText,
                  officialFilter === name && styles.filterPillTextActive,
                ]} numberOfLines={1}>
                  {name === 'All' ? 'All Officials' : name.split(' ').pop()}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Results header */}
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsLabel}>PROMISES</Text>
          <Text style={styles.resultsCount}>{filtered.length} shown</Text>
        </View>

        {/* Promise list */}
        <View style={styles.promiseList}>
          {filtered.map((promise) => (
            <PromiseCard
              key={promise.id}
              promise={promise}
              onOfficialPress={() => handleOfficialPress(promise)}
            />
          ))}
          {filtered.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No promises match your filters.</Text>
            </View>
          )}
        </View>

        {/* Data note */}
        <View style={styles.dataNote}>
          <Text style={styles.dataNoteText}>
            Data sourced from Congress.gov, official websites, and public record. Last updated March 2026.
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  scroll: { flex: 1 },

  // Header
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 2,
    borderBottomColor: colors.ink,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLogo: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 20,
    letterSpacing: 4,
    color: colors.ink,
  },
  headerTitle: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 12,
    color: colors.midGray,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },

  // Intro
  intro: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  introTitle: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 28,
    color: colors.ink,
    marginBottom: spacing.sm,
  },
  introBody: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    color: colors.midGray,
    lineHeight: 22,
  },

  // Stats bar
  statsBar: {
    flexDirection: 'row',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.ink,
    borderBottomWidth: 1,
    borderBottomColor: colors.midGray,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 20,
    color: colors.paper,
  },
  statLabel: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 8,
    color: colors.midGray,
    letterSpacing: 0.5,
    marginTop: 1,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.midGray,
    marginVertical: 4,
  },

  // Filters
  filterSection: {
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  filterSectionLabel: {
    ...typography.label,
    fontSize: 9,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xs,
  },
  filterRow: {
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
    color: colors.white,
  },

  // Results
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.cream,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  resultsLabel: {
    ...typography.label,
  },
  resultsCount: {
    ...typography.caption,
  },

  // Promise cards
  promiseList: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  promiseCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 2,
    padding: spacing.md,
  },
  promiseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  officialLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flex: 1,
  },
  partyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  officialName: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 13,
    color: colors.ink,
    flex: 1,
  },
  chevron: {
    fontSize: 16,
    color: colors.lightGray,
    marginRight: spacing.xs,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: 1,
  },
  statusBadgeText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 8,
    color: colors.white,
    letterSpacing: 0.8,
  },
  promiseQuote: {
    fontFamily: 'PlayfairDisplay_400Regular',
    fontSize: 14,
    lineHeight: 21,
    color: colors.ink,
    fontStyle: 'italic',
    marginBottom: spacing.sm,
    paddingLeft: spacing.sm,
    borderLeftWidth: 2,
    borderLeftColor: colors.lightGray,
  },
  evidenceBox: {
    backgroundColor: colors.cream,
    padding: spacing.sm,
    borderRadius: 2,
    marginBottom: spacing.sm,
  },
  evidenceLabel: {
    ...typography.label,
    fontSize: 8,
    marginBottom: 3,
  },
  evidenceText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: colors.ink,
    lineHeight: 18,
  },
  promiseFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerDate: {
    ...typography.caption,
    fontSize: 10,
  },
  footerSources: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 10,
    color: colors.midGray,
    fontStyle: 'italic',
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

  // Data note
  dataNote: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    marginBottom: spacing.xxl,
  },
  dataNoteText: {
    ...typography.caption,
    textAlign: 'center',
    lineHeight: 20,
  },
});
