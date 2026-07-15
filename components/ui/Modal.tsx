import React from "react";
import { Modal as RNModal, Pressable, View } from "react-native";
import { BlurView } from "expo-blur";
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from "react-native-reanimated";
import { useTheme } from "@theme/ThemeProvider";

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  position?: "center" | "bottom";
}

export function Modal({ visible, onClose, children, position = "center" }: ModalProps) {
  const { colors, radii, spacing, isDark } = useTheme();

  return (
    <RNModal visible={visible} transparent animationType="none" onRequestClose={onClose} statusBarTranslucent>
      <View style={{ flex: 1 }}>
        <Animated.View entering={FadeIn.duration(200)} exiting={FadeOut.duration(200)} style={{ flex: 1 }}>
          <BlurView
            intensity={30}
            tint={isDark ? "dark" : "light"}
            style={{ flex: 1, justifyContent: position === "center" ? "center" : "flex-end" }}
          >
            <Pressable
              onPress={onClose}
              style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
            />
            <Animated.View
              entering={position === "bottom" ? SlideInDown.duration(280) : FadeIn.duration(220)}
              exiting={position === "bottom" ? SlideOutDown.duration(220) : FadeOut.duration(180)}
              style={{
                margin: position === "center" ? spacing["2xl"] : 0,
                backgroundColor: colors.surface,
                borderRadius: position === "bottom" ? 0 : radii["2xl"],
                borderTopLeftRadius: radii["2xl"],
                borderTopRightRadius: radii["2xl"],
                padding: spacing["2xl"],
              }}
            >
              {children}
            </Animated.View>
          </BlurView>
        </Animated.View>
      </View>
    </RNModal>
  );
}
