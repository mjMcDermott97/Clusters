import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import PrimaryButton from "../components/PrimaryButton";
import { HomeStackParamList } from "../navigation/types";

type Props = NativeStackScreenProps<HomeStackParamList, "Home">;

export default function Home({ navigation }: Props) {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to MyApp!</Text>
      <Text style={styles.subtitle}>This is your home screen.</Text>

      <View style={styles.actionRow}>
        <PrimaryButton title="Tap me" onPress={() => setCount((c) => c + 1)} />
        <Text style={styles.countText}>
          You tapped {count} time{count === 1 ? "" : "s"}.
        </Text>
      </View>

      <PrimaryButton
        title="Go to Details"
        onPress={() => navigation.navigate("Details")}
        style={styles.detailsButton}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 24,
    textAlign: "center",
  },
  actionRow: {
    width: "100%",
    alignItems: "center",
  },
  countText: {
    marginTop: 12,
    fontSize: 16,
  },
  detailsButton: {
    marginTop: 24,
    width: "100%",
  },
});
