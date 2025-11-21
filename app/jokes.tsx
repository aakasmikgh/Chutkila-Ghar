import { jokes } from "@/constants/jokes";
import { ChevronLeft, ChevronRight, Smile } from "lucide-react-native";
import React, { useRef, useState } from "react";
import {
  Animated,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const AdBanner = () => {
  return (
    <View style={styles.adBanner}>
      <Text style={styles.adText}>Advertisement</Text>
      <Text style={styles.adSubtext}>Ad space - Integrates with AdMob in production build</Text>
    </View>
  );
};

export default function JokesScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  const animateTransition = (direction: "next" | "prev") => {
    Animated.parallel([
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]),
      Animated.sequence([
        Animated.timing(slideAnim, {
          toValue: direction === "next" ? -20 : 20,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      animateTransition("prev");
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < jokes.length - 1) {
      animateTransition("next");
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <View style={styles.wrapper}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Smile size={32} color="#FF6B6B" strokeWidth={2.5} />
          <Text style={styles.headerTitle}>Chutkila Ghar</Text>
        </View>

        <View style={styles.content}>
          <Animated.View
            style={[
              styles.card,
              {
                opacity: fadeAnim,
                transform: [{ translateX: slideAnim }],
              },
            ]}
          >
            <Text style={styles.jokeText}>{jokes[currentIndex]}</Text>
            {/* <View style={styles.counter}>
              <Text style={styles.counterText}>
                {currentIndex + 1} / {jokes.length}
              </Text>
            </View> */}
          </Animated.View>

          <AdBanner />

          <View style={styles.navigation}>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                styles.prevButton,
                currentIndex === 0 && styles.buttonDisabled,
                pressed && styles.buttonPressed,
              ]}
              onPress={handlePrev}
              disabled={currentIndex === 0}
            >
              <ChevronLeft
                size={28}
                color={currentIndex === 0 ? "#ccc" : "#fff"}
                strokeWidth={2.5}
              />
              <Text
                style={[
                  styles.buttonText,
                  currentIndex === 0 && styles.buttonTextDisabled,
                ]}
              >
                Previous
              </Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.button,
                styles.nextButton,
                currentIndex === jokes.length - 1 && styles.buttonDisabled,
                pressed && styles.buttonPressed,
              ]}
              onPress={handleNext}
              disabled={currentIndex === jokes.length - 1}
            >
              <Text
                style={[
                  styles.buttonText,
                  currentIndex === jokes.length - 1 &&
                    styles.buttonTextDisabled,
                ]}
              >
                Next
              </Text>
              <ChevronRight
                size={28}
                color={currentIndex === jokes.length - 1 ? "#ccc" : "#fff"}
                strokeWidth={2.5}
              />
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#FF6B6B",
  },
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    gap: 12,
    backgroundColor: "#fff",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800" as const,
    color: "#1a1a1a",
    letterSpacing: -0.5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 20,
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 32,
    minHeight: 300,
    justifyContent: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  jokeText: {
    fontSize: 22,
    lineHeight: 34,
    color: "#1a1a1a",
    textAlign: "center",
    fontWeight: "500" as const,
  },
  counter: {
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    alignItems: "center",
  },
  counterText: {
    fontSize: 14,
    color: "#999",
    fontWeight: "600" as const,
  },
  navigation: {
    flexDirection: "row",
    gap: 12,
    paddingBottom: 20,
  },
  button: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
  },
  prevButton: {
    backgroundColor: "#FF6B6B",
  },
  nextButton: {
    backgroundColor: "#4ECDC4",
  },
  buttonDisabled: {
    backgroundColor: "#e0e0e0",
  },
  buttonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    fontSize: 17,
    fontWeight: "700" as const,
    color: "#fff",
  },
  buttonTextDisabled: {
    color: "#ccc",
  },
  adBanner: {
    backgroundColor: "#f0f0f0",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 60,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderStyle: "dashed" as const,
  },
  adText: {
    fontSize: 12,
    color: "#999",
    fontWeight: "600" as const,
    marginBottom: 4,
  },
  adSubtext: {
    fontSize: 10,
    color: "#bbb",
    textAlign: "center",
  },
});
