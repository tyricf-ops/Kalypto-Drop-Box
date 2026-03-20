import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { colors, spacing, typography } from '../theme';

const principles = [
  { icon: '⚖️', title: 'Neutral Presentation', desc: 'Facts only, no editorial spin. You decide what matters.' },
  { icon: '📖', title: 'Plain Language', desc: 'No legal jargon. Bills and votes explained in plain English.' },
  { icon: '✓', title: 'Verified Sources', desc: 'Every action linked to primary sources: Congress.gov, official records.' },
  { icon: '$', title: 'Follow the Money', desc: 'Campaign finance data from OpenSecrets, updated every election cycle.' },
  { icon: '◎', title: 'Personal Alignment', desc: 'Match your values to actual voting records — not party promises.' },
  { icon: '📋', title: 'Accountability Tracking', desc: 'We track campaign promises vs. actual legislative behavior.' },
];

export default function LandingScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.paper} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

        {/* Masthead */}
        <View style={styles.masthead}>
          <Text style={styles.mastheadLabel}>POLARIS</Text>
          <View style={styles.mastheadDivider} />
          <Text style={styles.mastheadSub}>POLITICAL TRANSPARENCY</Text>
        </View>

        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroHeadline}>Know what your{'\n'}officials actually do.</Text>
          <Text style={styles.heroSub}>
            Not what they say. Not what their party claims.{'\n'}What they vote for, sponsor, and fund.
          </Text>
          <View style={styles.heroActions}>
            <TouchableOpacity
              style={styles.btnPrimary}
              onPress={() => navigation.navigate('Survey')}
            >
              <Text style={styles.btnPrimaryText}>Build Your Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.btnGhost}
              onPress={() => navigation.navigate('Main')}
            >
              <Text style={styles.btnGhostText}>Browse Officials</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Ticker */}
        <View style={styles.ticker}>
          <Text style={styles.tickerLabel}>RECENT ACTIVITY</Text>
          <Text style={styles.tickerText}>
            S. 1247 Clean Energy Act passed 54–46 · H.R. 4102 Tax Relief Extension passed 225–206 · S. 1102 Veterans Mental Health Act passed 89–11
          </Text>
        </View>

        <View style={styles.divider} />

        {/* Principles Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>HOW POLARIS WORKS</Text>
          <Text style={styles.sectionTitle}>Built on six principles</Text>

          <View style={styles.grid}>
            {principles.map((p, i) => (
              <View key={i} style={styles.principleCard}>
                <Text style={styles.principleIcon}>{p.icon}</Text>
                <Text style={styles.principleTitle}>{p.title}</Text>
                <Text style={styles.principleDesc}>{p.desc}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.divider} />

        {/* CTA */}
        <View style={styles.ctaSection}>
          <Text style={styles.ctaTitle}>Your representatives. Your record.</Text>
          <Text style={styles.ctaBody}>
            Answer six questions about the issues that matter to you. We'll show you how your elected officials are voting on those exact topics.
          </Text>
          <TouchableOpacity
            style={styles.btnGold}
            onPress={() => navigation.navigate('Survey')}
          >
            <Text style={styles.btnGoldText}>GET STARTED</Text>
          </TouchableOpacity>
        </View>

        {/* Footer note */}
        <View style={styles.footerNote}>
          <Text style={styles.footerText}>Data sourced from Congress.gov · OpenSecrets.org · FactCheck.org</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  scroll: {
    flex: 1,
  },
  container: {
    paddingBottom: spacing.xxxl,
  },

  // Masthead
  masthead: {
    alignItems: 'center',
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 2,
    borderBottomColor: colors.ink,
  },
  mastheadLabel: {
    fontSize: 28,
    letterSpacing: 8,
    fontFamily: 'PlayfairDisplay_700Bold',
    color: colors.ink,
  },
  mastheadDivider: {
    width: 60,
    height: 1,
    backgroundColor: colors.gold,
    marginVertical: spacing.xs,
  },
  mastheadSub: {
    fontSize: 10,
    letterSpacing: 3,
    fontFamily: 'DMSans_500Medium',
    color: colors.midGray,
  },

  // Hero
  hero: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xxl,
  },
  heroHeadline: {
    fontSize: 34,
    lineHeight: 42,
    fontFamily: 'PlayfairDisplay_700Bold',
    color: colors.ink,
    marginBottom: spacing.md,
  },
  heroSub: {
    ...typography.body,
    color: colors.midGray,
    marginBottom: spacing.xl,
    lineHeight: 24,
  },
  heroActions: {
    gap: spacing.sm,
  },
  btnPrimary: {
    backgroundColor: colors.ink,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    borderRadius: 2,
  },
  btnPrimaryText: {
    color: colors.paper,
    fontFamily: 'DMSans_700Bold',
    fontSize: 15,
    letterSpacing: 0.5,
  },
  btnGhost: {
    borderWidth: 1,
    borderColor: colors.ink,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    borderRadius: 2,
  },
  btnGhostText: {
    color: colors.ink,
    fontFamily: 'DMSans_500Medium',
    fontSize: 15,
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: colors.lightGray,
    marginHorizontal: spacing.lg,
  },

  // Ticker
  ticker: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.cream,
  },
  tickerLabel: {
    ...typography.label,
    marginBottom: spacing.xs,
  },
  tickerText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: colors.midGray,
    lineHeight: 20,
  },

  // Principles
  section: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  sectionLabel: {
    ...typography.label,
    marginBottom: spacing.xs,
  },
  sectionTitle: {
    ...typography.h2,
    marginBottom: spacing.lg,
  },
  grid: {
    gap: spacing.md,
  },
  principleCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 2,
    padding: spacing.md,
  },
  principleIcon: {
    fontSize: 20,
    marginBottom: spacing.xs,
  },
  principleTitle: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 14,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  principleDesc: {
    ...typography.bodySmall,
    color: colors.midGray,
    lineHeight: 18,
  },

  // CTA
  ctaSection: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    backgroundColor: colors.ink,
    marginHorizontal: spacing.lg,
    marginVertical: spacing.xl,
    borderRadius: 2,
  },
  ctaTitle: {
    fontSize: 22,
    lineHeight: 30,
    fontFamily: 'PlayfairDisplay_700Bold',
    color: colors.paper,
    marginBottom: spacing.sm,
  },
  ctaBody: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    lineHeight: 22,
    color: colors.lightGray,
    marginBottom: spacing.lg,
  },
  btnGold: {
    backgroundColor: colors.gold,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderRadius: 2,
  },
  btnGoldText: {
    color: colors.ink,
    fontFamily: 'DMSans_700Bold',
    fontSize: 13,
    letterSpacing: 1.5,
  },

  // Footer
  footerNote: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  footerText: {
    ...typography.caption,
    textAlign: 'center',
    lineHeight: 20,
  },
});
