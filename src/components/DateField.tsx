import { useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import DateTimePicker, {
  DateTimePickerAndroid,
} from '@react-native-community/datetimepicker';

import { lightColors, radius, spacing, typography } from '@/theme';
import { formatDate, parseISODate, toISODate } from '@/utils/date';

type Props = {
  label: string;
  value: string;
  onChange: (next: string) => void;
  clearable?: boolean;
  error?: string;
  minimumDate?: Date;
  maximumDate?: Date;
};

export function DateField({
  label,
  value,
  onChange,
  clearable,
  error,
  minimumDate,
  maximumDate,
}: Props) {
  const [iosVisible, setIosVisible] = useState(false);
  const [iosDraft, setIosDraft] = useState<Date>(parseISODate(value));

  const open = () => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: parseISODate(value),
        mode: 'date',
        minimumDate,
        maximumDate,
        onChange: (event, selected) => {
          if (event.type === 'set' && selected) {
            onChange(toISODate(selected));
          }
        },
      });
    } else {
      setIosDraft(parseISODate(value));
      setIosVisible(true);
    }
  };

  const commitIos = () => {
    onChange(toISODate(iosDraft));
    setIosVisible(false);
  };

  return (
    <View style={styles.field}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {clearable && value ? (
          <Pressable onPress={() => onChange('')} hitSlop={8}>
            <Text style={styles.clear}>Clear</Text>
          </Pressable>
        ) : null}
      </View>
      <Pressable
        onPress={open}
        accessibilityRole="button"
        accessibilityLabel={label}
        style={[styles.button, error ? styles.buttonError : null]}
      >
        <Text style={[styles.buttonText, !value && styles.buttonPlaceholder]}>
          {value ? formatDate(value) : 'Select a date'}
        </Text>
      </Pressable>
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {Platform.OS === 'ios' ? (
        <Modal
          visible={iosVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setIosVisible(false)}
        >
          <Pressable
            style={styles.backdrop}
            onPress={() => setIosVisible(false)}
          />
          <View style={styles.sheet}>
            <View style={styles.sheetHeader}>
              <Pressable onPress={() => setIosVisible(false)} hitSlop={8}>
                <Text style={styles.sheetAction}>Cancel</Text>
              </Pressable>
              <Text style={styles.sheetTitle}>{label}</Text>
              <Pressable onPress={commitIos} hitSlop={8}>
                <Text style={[styles.sheetAction, styles.sheetActionPrimary]}>
                  Done
                </Text>
              </Pressable>
            </View>
            <DateTimePicker
              value={iosDraft}
              mode="date"
              display="spinner"
              minimumDate={minimumDate}
              maximumDate={maximumDate}
              onChange={(_, selected) => {
                if (selected) setIosDraft(selected);
              }}
            />
          </View>
        </Modal>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: spacing.xs },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    ...typography.label,
    color: lightColors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  clear: {
    ...typography.caption,
    color: lightColors.primary,
    fontWeight: '600',
  },
  button: {
    backgroundColor: lightColors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderColor: lightColors.border,
  },
  buttonError: {
    borderColor: lightColors.danger,
  },
  buttonText: {
    ...typography.body,
    color: lightColors.text,
  },
  buttonPlaceholder: {
    color: lightColors.textDim,
  },
  error: {
    ...typography.caption,
    color: lightColors.danger,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    backgroundColor: lightColors.background,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingBottom: spacing.xl,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: lightColors.border,
  },
  sheetTitle: {
    ...typography.bodyStrong,
    color: lightColors.text,
  },
  sheetAction: {
    ...typography.body,
    color: lightColors.textMuted,
  },
  sheetActionPrimary: {
    color: lightColors.primary,
    fontWeight: '600',
  },
});
