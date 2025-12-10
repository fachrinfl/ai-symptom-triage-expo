import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ShieldCheck, AlertCircle, AlertTriangle, Info, CheckCircle2, Clock, Phone } from 'lucide-react-native';
import { TriageResult } from '../types/triage';
import { AppCard } from '@/components/common/AppCard';
import { Tag } from '@/components/common/Tag';

interface RiskSummaryCardProps {
  result: TriageResult;
}

export const RiskSummaryCard: React.FC<RiskSummaryCardProps> = ({ result }) => {
  const { riskLevel, confidenceScore, explanations } = result;

  const riskConfig = {
    low: {
      icon: ShieldCheck,
      iconColor: '#16A34A',
      bgColor: '#DCFCE7',
      textColor: '#16A34A',
      label: 'Low Risk',
      message: 'Your symptoms suggest a low risk level.',
      recommendation: 'Monitor your symptoms and consult a healthcare provider if they persist or worsen.',
      actionIcon: Clock,
      actionText: 'Monitor symptoms',
    },
    medium: {
      icon: AlertCircle,
      iconColor: '#F97316',
      bgColor: '#FFEDD5',
      textColor: '#F97316',
      label: 'Medium Risk',
      message: 'Your symptoms suggest a moderate risk level.',
      recommendation: 'Consider consulting a healthcare provider within 24-48 hours for evaluation.',
      actionIcon: Phone,
      actionText: 'Consult healthcare provider',
    },
    high: {
      icon: AlertTriangle,
      iconColor: '#DC2626',
      bgColor: '#FEE2E2',
      textColor: '#DC2626',
      label: 'High Risk',
      message: 'Your symptoms suggest a higher risk level.',
      recommendation: 'Please seek medical attention promptly. Consider visiting an emergency department or urgent care center.',
      actionIcon: Phone,
      actionText: 'Seek immediate medical care',
    },
  };

  const config = riskConfig[riskLevel];
  const Icon = config.icon;
  const ActionIcon = config.actionIcon;

  return (
    <View style={styles.container}>
      {/* Risk Level Card */}
      <AppCard style={[styles.riskCard, { backgroundColor: config.bgColor }]}>
        <View style={styles.riskHeader}>
          <View style={[styles.iconContainer, { backgroundColor: config.bgColor }]}>
            <Icon size={56} color={config.iconColor} />
          </View>
          <View style={styles.riskInfo}>
            <Text style={[styles.riskLabel, { color: config.textColor }]}>
              {config.label}
            </Text>
            <View style={styles.confidenceContainer}>
              <Text style={styles.confidenceLabel}>Confidence Score</Text>
              <View style={styles.confidenceBar}>
                <View 
                  style={[
                    styles.confidenceFill, 
                    { 
                      width: `${confidenceScore}%`,
                      backgroundColor: config.iconColor,
                    }
                  ]} 
                />
              </View>
              <Text style={[styles.confidenceValue, { color: config.textColor }]}>
                {confidenceScore}%
              </Text>
            </View>
          </View>
        </View>
        <Text style={[styles.riskMessage, { color: config.textColor }]}>
          {config.message}
        </Text>
      </AppCard>

      {/* Key Factors */}
      {explanations.length > 0 && (
        <AppCard style={styles.factorsCard}>
          <View style={styles.sectionHeader}>
            <Info size={20} color="#2563EB" />
            <Text style={styles.sectionTitle}>Key Assessment Factors</Text>
          </View>
          <View style={styles.tagsContainer}>
            {explanations.map((explanation, index) => (
              <Tag key={index} label={explanation} variant={riskLevel} />
            ))}
          </View>
        </AppCard>
      )}

      {/* Recommendation */}
      <AppCard style={styles.recommendationCard}>
        <View style={styles.sectionHeader}>
          <ActionIcon size={20} color={config.iconColor} />
          <Text style={styles.sectionTitle}>Recommended Action</Text>
        </View>
        <Text style={styles.recommendationText}>
          {config.recommendation}
        </Text>
        <View style={[styles.actionBadge, { backgroundColor: config.bgColor }]}>
          <ActionIcon size={16} color={config.iconColor} />
          <Text style={[styles.actionText, { color: config.textColor }]}>
            {config.actionText}
          </Text>
        </View>
      </AppCard>

      {/* Important Disclaimer */}
      <View style={styles.disclaimerCard}>
        <View style={styles.disclaimerHeader}>
          <Info size={18} color="#0EA5E9" />
          <Text style={styles.disclaimerTitle}>Important Notice</Text>
        </View>
        <Text style={styles.disclaimerText}>
          This assessment is not a medical diagnosis and should not replace professional medical advice. 
          If your symptoms worsen, persist, or you have any concerns, please seek immediate medical attention.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  riskCard: {
    padding: 20,
    marginBottom: 0,
  },
  riskHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    gap: 16,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  riskInfo: {
    flex: 1,
  },
  riskLabel: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
  },
  confidenceContainer: {
    marginTop: 8,
  },
  confidenceLabel: {
    fontSize: 12,
    color: '#4A5568',
    marginBottom: 6,
    fontWeight: '500',
  },
  confidenceBar: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 6,
  },
  confidenceFill: {
    height: '100%',
    borderRadius: 4,
  },
  confidenceValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  riskMessage: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 24,
  },
  factorsCard: {
    marginBottom: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A202C',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  recommendationCard: {
    marginBottom: 0,
  },
  recommendationText: {
    fontSize: 16,
    color: '#4A5568',
    lineHeight: 24,
    marginBottom: 16,
  },
  actionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    gap: 8,
    alignSelf: 'flex-start',
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
  },
  disclaimerCard: {
    backgroundColor: '#E0F2FE',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  disclaimerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  disclaimerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0EA5E9',
  },
  disclaimerText: {
    fontSize: 14,
    color: '#0C4A6E',
    lineHeight: 20,
  },
});

