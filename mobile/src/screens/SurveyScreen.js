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
import { surveyQuestions } from '../data/surveyQuestions';

export default function SurveyScreen({ navigation, route }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(false);

  const question = surveyQuestions[currentQ];
  const total = surveyQuestions.length;
  const selected = answers[question?.id];
  const progress = (currentQ / total) * 100;

  const handleSelect = (option) => {
    setAnswers((prev) => ({ ...prev, [question.id]: option }));
  };

  const handleNext = () => {
    if (currentQ < total - 1) {
      setCurrentQ((q) => q + 1);
    } else {
      buildProfile();
    }
  };

  const handleBack = () => {
    if (currentQ > 0) setCurrentQ((q) => q - 1);
  };

  const buildProfile = () => {
    const allTags = Object.values(answers).flatMap((opt) => opt.tags);
    const tagCounts = {};
    allTags.forEach((t) => { tagCounts[t] = (tagCounts[t] || 0) + 1; });
    const sortedTags = Object.entries(tagCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([tag]) => tag);

    const categories = Object.values(answers).map((opt) => opt.tags[0]);

    const profile = {
      tags: sortedTags,
      categories,
      answers,
      createdAt: new Date().toISOString(),
    };

    setDone(true);
    setTimeout(() => {
      navigation.replace('Main', { userProfile: profile });
    }, 1800);
  };

  if (done) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.doneContainer}>
          <Text style={styles.doneIcon}>◎</Text>
          <Text style={styles.doneTitle}>Profile built.</Text>
          <Text style={styles.doneSub}>Matching you with your officials...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.paper} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerLabel}>POLARIS</Text>
        <View style={{ width: 60 }} />
      </View>

      {/* Progress bar */}
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>

        {/* Question counter */}
        <View style={styles.counter}>
          <Text style={styles.counterText}>{currentQ + 1} / {total}</Text>
          <Text style={styles.categoryLabel}>{question.category.toUpperCase()}</Text>
        </View>

        {/* Question */}
        <Text style={styles.questionIcon}>{question.icon}</Text>
        <Text style={styles.questionText}>{question.question}</Text>

        {/* Options */}
        <View style={styles.options}>
          {question.options.map((opt) => {
            const isSelected = selected?.id === opt.id;
            return (
              <TouchableOpacity
                key={opt.id}
                style={[styles.option, isSelected && styles.optionSelected]}
                onPress={() => handleSelect(opt)}
                activeOpacity={0.7}
              >
                <View style={[styles.optionRadio, isSelected && styles.optionRadioSelected]}>
                  {isSelected && <View style={styles.optionRadioDot} />}
                </View>
                <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

      </ScrollView>

      {/* Nav buttons */}
      <View style={styles.navBar}>
        {currentQ > 0 ? (
          <TouchableOpacity style={styles.btnBack} onPress={handleBack}>
            <Text style={styles.btnBackText}>Back</Text>
          </TouchableOpacity>
        ) : (
          <View style={{ flex: 1 }} />
        )}

        <TouchableOpacity
          style={[styles.btnNext, !selected && styles.btnNextDisabled]}
          onPress={handleNext}
          disabled={!selected}
        >
          <Text style={styles.btnNextText}>
            {currentQ < total - 1 ? 'Continue →' : 'Build Profile'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.paper,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  backBtn: {
    width: 60,
  },
  backText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    color: colors.midGray,
  },
  headerLabel: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 16,
    letterSpacing: 3,
    color: colors.ink,
  },

  // Progress
  progressTrack: {
    height: 3,
    backgroundColor: colors.lightGray,
  },
  progressFill: {
    height: 3,
    backgroundColor: colors.gold,
  },

  scroll: { flex: 1 },
  container: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
  },

  // Counter
  counter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  counterText: {
    ...typography.label,
  },
  categoryLabel: {
    ...typography.label,
    color: colors.gold,
  },

  // Question
  questionIcon: {
    fontSize: 32,
    marginBottom: spacing.md,
  },
  questionText: {
    fontSize: 22,
    lineHeight: 30,
    fontFamily: 'PlayfairDisplay_700Bold',
    color: colors.ink,
    marginBottom: spacing.xl,
  },

  // Options
  options: {
    gap: spacing.sm,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 2,
    padding: spacing.md,
    gap: spacing.sm,
  },
  optionSelected: {
    borderColor: colors.gold,
    backgroundColor: '#fdf8ec',
  },
  optionRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionRadioSelected: {
    borderColor: colors.gold,
  },
  optionRadioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.gold,
  },
  optionText: {
    flex: 1,
    fontFamily: 'DMSans_400Regular',
    fontSize: 15,
    color: colors.ink,
    lineHeight: 22,
  },
  optionTextSelected: {
    fontFamily: 'DMSans_500Medium',
    color: colors.ink,
  },

  // Nav bar
  navBar: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    backgroundColor: colors.paper,
  },
  btnBack: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.lightGray,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderRadius: 2,
  },
  btnBackText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 15,
    color: colors.midGray,
  },
  btnNext: {
    flex: 2,
    backgroundColor: colors.ink,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderRadius: 2,
  },
  btnNextDisabled: {
    backgroundColor: colors.lightGray,
  },
  btnNextText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 15,
    color: colors.paper,
  },

  // Done state
  doneContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  doneIcon: {
    fontSize: 48,
    color: colors.gold,
  },
  doneTitle: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 28,
    color: colors.ink,
  },
  doneSub: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 15,
    color: colors.midGray,
  },
});
