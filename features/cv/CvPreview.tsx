import React from "react";
import { View } from "react-native";
import { Text } from "@components/ui/Text";
import { CvDocument } from "@/types";

export function CvPreview({ cv }: { cv: CvDocument }) {
  const { personalInfo, experience, education, skills } = cv;
  const isMinimal = cv.templateId === "minimal";
  const isProfessional = cv.templateId === "professional";

  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 20,
        aspectRatio: 0.75,
        overflow: "hidden",
      }}
    >
      <View
        style={{
          borderBottomWidth: isMinimal ? 0 : 3,
          borderBottomColor: cv.accentColor,
          paddingBottom: 10,
          marginBottom: 12,
        }}
      >
        <Text style={{ fontSize: 20, fontFamily: "Inter_800ExtraBold", color: isProfessional ? "#0F172A" : cv.accentColor }}>
          {personalInfo.fullName || "Your Name"}
        </Text>
        <Text style={{ fontSize: 11, fontFamily: "Inter_500Medium", color: "#64748B", marginTop: 2 }}>
          {personalInfo.jobTitle || "Job Title"}
        </Text>
        <Text style={{ fontSize: 9, fontFamily: "Inter_400Regular", color: "#94A3B8", marginTop: 4 }}>
          {[personalInfo.email, personalInfo.phone, personalInfo.location].filter(Boolean).join("  ·  ") ||
            "email · phone · location"}
        </Text>
      </View>

      {personalInfo.summary ? (
        <Text style={{ fontSize: 9, fontFamily: "Inter_400Regular", color: "#334155", marginBottom: 12 }} numberOfLines={3}>
          {personalInfo.summary}
        </Text>
      ) : null}

      {experience.length > 0 ? (
        <View style={{ marginBottom: 12 }}>
          <Text style={{ fontSize: 11, fontFamily: "Inter_700Bold", color: cv.accentColor, marginBottom: 4 }}>EXPERIENCE</Text>
          {experience.slice(0, 2).map((item) => (
            <View key={item.id} style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 10, fontFamily: "Inter_600SemiBold", color: "#0F172A" }}>{item.role}</Text>
              <Text style={{ fontSize: 8, fontFamily: "Inter_400Regular", color: "#64748B" }}>
                {item.company} · {item.startDate}–{item.current ? "Present" : item.endDate}
              </Text>
            </View>
          ))}
        </View>
      ) : null}

      {education.length > 0 ? (
        <View style={{ marginBottom: 12 }}>
          <Text style={{ fontSize: 11, fontFamily: "Inter_700Bold", color: cv.accentColor, marginBottom: 4 }}>EDUCATION</Text>
          {education.slice(0, 2).map((item) => (
            <View key={item.id} style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 10, fontFamily: "Inter_600SemiBold", color: "#0F172A" }}>{item.degree}</Text>
              <Text style={{ fontSize: 8, fontFamily: "Inter_400Regular", color: "#64748B" }}>{item.institution}</Text>
            </View>
          ))}
        </View>
      ) : null}

      {skills.length > 0 ? (
        <View>
          <Text style={{ fontSize: 11, fontFamily: "Inter_700Bold", color: cv.accentColor, marginBottom: 6 }}>SKILLS</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 4 }}>
            {skills.slice(0, 8).map((skill) => (
              <View
                key={skill.id}
                style={{ backgroundColor: `${cv.accentColor}1A`, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3 }}
              >
                <Text style={{ fontSize: 8, fontFamily: "Inter_500Medium", color: cv.accentColor }}>{skill.name}</Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}
    </View>
  );
}
