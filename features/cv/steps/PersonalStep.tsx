import React from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { Briefcase, Globe, Mail, MapPin, Phone, User } from "lucide-react-native";
import { Input } from "@components/ui/Input";
import { useTheme } from "@theme/ThemeProvider";
import { useCvBuilderStore } from "@store/cvBuilderStore";

export function PersonalStep() {
  const { colors, spacing } = useTheme();
  const personalInfo = useCvBuilderStore((s) => s.draft.personalInfo);
  const updatePersonalInfo = useCvBuilderStore((s) => s.updatePersonalInfo);

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={{ gap: spacing.lg }}>
          <Input
            label="Full Name"
            value={personalInfo.fullName}
            onChangeText={(fullName) => updatePersonalInfo({ fullName })}
            leftIcon={<User size={18} color={colors.textSecondary} />}
          />
          <Input
            label="Job Title"
            placeholder="e.g. Frontend Engineer"
            value={personalInfo.jobTitle}
            onChangeText={(jobTitle) => updatePersonalInfo({ jobTitle })}
            leftIcon={<Briefcase size={18} color={colors.textSecondary} />}
          />
          <Input
            label="Email"
            value={personalInfo.email}
            onChangeText={(email) => updatePersonalInfo({ email })}
            keyboardType="email-address"
            autoCapitalize="none"
            leftIcon={<Mail size={18} color={colors.textSecondary} />}
          />
          <Input
            label="Phone"
            value={personalInfo.phone}
            onChangeText={(phone) => updatePersonalInfo({ phone })}
            keyboardType="phone-pad"
            leftIcon={<Phone size={18} color={colors.textSecondary} />}
          />
          <Input
            label="Location"
            value={personalInfo.location}
            onChangeText={(location) => updatePersonalInfo({ location })}
            leftIcon={<MapPin size={18} color={colors.textSecondary} />}
          />
          <Input
            label="Website / Portfolio"
            value={personalInfo.website}
            onChangeText={(website) => updatePersonalInfo({ website })}
            autoCapitalize="none"
            leftIcon={<Globe size={18} color={colors.textSecondary} />}
          />
          <Input
            label="Professional Summary"
            value={personalInfo.summary}
            onChangeText={(summary) => updatePersonalInfo({ summary })}
            multiline
            numberOfLines={4}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
