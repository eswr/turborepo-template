import React, { useMemo, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  Pressable,
  SafeAreaView,
  StatusBar,
  useWindowDimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useRuntime } from "../effect/runtime";
import { e2eIds } from "../e2eIds";
import type { RootStackParamList } from "../nav/AppNav";

const COLORS = {
  background: "#050505",
  cardBg: "#121212",
  pink: "#FF2E63",
  textWhite: "#FFFFFF",
  textGrey: "#888888",
  inputBorder: "#2A2A2A",
  glowBlue: "rgba(0, 200, 255, 0.15)",
  glowPurple: "rgba(200, 0, 255, 0.2)",
};

export const AuthScreen: React.FC = () => {
  const { supabase, supabaseUrl } = useRuntime();
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { width } = useWindowDimensions();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);

  const styles = useMemo(() => createStyles(width), [width]);

  const signIn = async () => {
    setErr(null);

    try {
      const action =
        mode === "signup"
          ? supabase.auth.signUp({ email, password })
          : supabase.auth.signInWithPassword({ email, password });

      const { data, error } = await Promise.race([
        action,
        new Promise<{ data: any; error: any }>((_, reject) =>
          setTimeout(() => reject(new Error("Sign-in timed out after 10s")), 10000),
        ),
      ]);

      if (error) {
        setErr(error.message);
        return;
      }

      if (!data.user) {
        setErr("Sign-in returned no user");
        return;
      }

      nav.replace("OnboardingChooseUsername");
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.topGlow} />
      <View style={styles.purpleWaveLeft} />
      <View style={styles.purpleWaveRight} />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.visualContainer}>
          <View style={styles.recordContainer}>
            <View style={styles.recordGlow} />
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1603048588665-791ca8deb5e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
              }}
              style={styles.vinylImage}
              resizeMode="cover"
            />
            <View style={styles.vinylOverlay} />
            <View style={styles.vinylCenter}>
              <View style={styles.vinylCenterDot} />
            </View>
          </View>

          <View style={styles.headerTextContainer}>
            <Text style={styles.headerText}>J</Text>
            <Text style={styles.headerText}>U</Text>
            <Text style={styles.headerText}>K</Text>
            <Text style={styles.headerText}>E</Text>
            <Text style={styles.headerText}>B</Text>
            <View style={styles.iconO}>
              <View style={styles.iconODot} />
            </View>
            <Text style={styles.headerText}>X</Text>
          </View>
        </View>

        <View style={styles.formSection}>
          <View style={styles.toggleContainer}>
            <Pressable
              style={[styles.toggleButton, mode === "login" && styles.activeToggle]}
              onPress={() => setMode("login")}
            >
              <Text style={styles.toggleText}>Login</Text>
            </Pressable>
            <Pressable
              style={[styles.toggleButton, mode === "signup" && styles.activeToggle]}
              onPress={() => setMode("signup")}
            >
              <Text style={styles.toggleText}>Sign up</Text>
            </Pressable>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>username or email</Text>
            <TextInput
              testID={e2eIds.authEmail}
              style={styles.input}
              placeholderTextColor="#444"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>password</Text>
            <TextInput
              testID={e2eIds.authPassword}
              style={styles.input}
              placeholderTextColor="#444"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>
        </View>
      </SafeAreaView>

      <Pressable testID={e2eIds.authSignIn} style={styles.fabContainer} onPress={signIn}>
        <View style={styles.fabRingOuter}>
          <View style={styles.fabRingInner}>
            <View style={styles.fabCenter}>
              <Text style={styles.arrowIcon}>→</Text>
            </View>
          </View>
        </View>
      </Pressable>

      <Text testID={e2eIds.debugSupabaseUrl} style={styles.debugText}>
        Supabase: {supabaseUrl}
      </Text>

      {err ? (
        <Text testID={e2eIds.authError} style={styles.errorText}>
          {err}
        </Text>
      ) : (
        <Text testID={e2eIds.authError}></Text>
      )}

      <Text testID={e2eIds.authCurrentUserEmail}></Text>
      <Text testID={e2eIds.authCurrentOrgId}></Text>
    </View>
  );
};

const createStyles = (width: number) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
      alignItems: "center",
    },
    safeArea: {
      flex: 1,
      width: "100%",
      alignItems: "center",
      zIndex: 10,
    },
    topGlow: {
      position: "absolute",
      top: -100,
      width,
      height: 300,
      backgroundColor: COLORS.glowBlue,
      borderRadius: width / 2,
      transform: [{ scaleX: 1.5 }],
      opacity: 0.6,
    },
    purpleWaveLeft: {
      position: "absolute",
      top: 200,
      left: -50,
      width: 150,
      height: 300,
      backgroundColor: COLORS.glowPurple,
      borderTopRightRadius: 100,
      borderBottomRightRadius: 0,
      opacity: 0.6,
      transform: [{ rotate: "10deg" }],
    },
    purpleWaveRight: {
      position: "absolute",
      top: 200,
      right: -50,
      width: 150,
      height: 300,
      backgroundColor: COLORS.glowPurple,
      borderTopLeftRadius: 100,
      borderBottomLeftRadius: 0,
      opacity: 0.6,
      transform: [{ rotate: "-10deg" }],
    },
    visualContainer: {
      marginTop: 40,
      alignItems: "center",
      justifyContent: "center",
      height: 320,
      width: "100%",
    },
    recordContainer: {
      width: 280,
      height: 280,
      borderRadius: 140,
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      position: "relative",
      marginTop: 20,
    },
    recordGlow: {
      position: "absolute",
      width: 280,
      height: 280,
      borderRadius: 140,
      backgroundColor: COLORS.pink,
      opacity: 0.15,
      transform: [{ scale: 1.1 }],
    },
    vinylImage: {
      width: 280,
      height: 280,
      borderRadius: 140,
    },
    vinylOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: "rgba(0,0,0,0.3)",
    },
    vinylCenter: {
      position: "absolute",
      width: 90,
      height: 90,
      borderRadius: 45,
      backgroundColor: COLORS.pink,
      alignItems: "center",
      justifyContent: "center",
    },
    vinylCenterDot: {
      width: 10,
      height: 10,
      backgroundColor: "black",
      borderRadius: 5,
    },
    headerTextContainer: {
      position: "absolute",
      top: 30,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      paddingHorizontal: 20,
      zIndex: 20,
    },
    headerText: {
      color: COLORS.textWhite,
      fontSize: 24,
      fontWeight: "500",
      marginHorizontal: 8,
    },
    iconO: {
      width: 22,
      height: 22,
      borderRadius: 11,
      borderWidth: 2,
      borderColor: COLORS.textWhite,
      alignItems: "center",
      justifyContent: "center",
      marginHorizontal: 8,
    },
    iconODot: {
      width: 6,
      height: 6,
      backgroundColor: COLORS.textWhite,
      borderRadius: 3,
    },
    formSection: {
      width: "100%",
      paddingHorizontal: 30,
      marginTop: 20,
    },
    toggleContainer: {
      flexDirection: "row",
      backgroundColor: "#1C1C1E",
      borderRadius: 30,
      padding: 4,
      height: 55,
      marginBottom: 40,
      borderWidth: 1,
      borderColor: "#222",
    },
    toggleButton: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 25,
    },
    activeToggle: {
      backgroundColor: COLORS.pink,
    },
    toggleText: {
      color: COLORS.textWhite,
      fontWeight: "600",
      fontSize: 16,
    },
    inputGroup: {
      marginBottom: 20,
    },
    label: {
      color: "#666",
      marginBottom: 10,
      fontSize: 14,
      paddingLeft: 4,
    },
    input: {
      borderWidth: 1,
      borderColor: "#333",
      borderRadius: 18,
      height: 55,
      paddingHorizontal: 20,
      color: COLORS.textWhite,
      fontSize: 16,
      backgroundColor: "#0E0E0E",
    },
    fabContainer: {
      position: "absolute",
      bottom: 40,
      right: 30,
      width: 80,
      height: 80,
      alignItems: "center",
      justifyContent: "center",
      zIndex: 50,
    },
    fabRingOuter: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: "rgba(50,50,50,0.5)",
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: "#333",
    },
    fabRingInner: {
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: "#222",
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: "#444",
    },
    fabCenter: {
      width: 34,
      height: 34,
      borderRadius: 17,
      backgroundColor: COLORS.pink,
      alignItems: "center",
      justifyContent: "center",
    },
    arrowIcon: {
      color: "white",
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 2,
    },
    debugText: {
      position: "absolute",
      left: 16,
      bottom: 12,
      color: "rgba(255,255,255,0.4)",
      fontSize: 10,
    },
    errorText: {
      position: "absolute",
      left: 16,
      bottom: 32,
      color: "#EE646B",
      fontSize: 12,
    },
  });

export default AuthScreen;
