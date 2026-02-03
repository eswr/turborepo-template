import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { colors, Typography } from "@jukebox/ui";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useRuntime } from "../effect/runtime";
import { e2eIds } from "../e2eIds";
import type { RootStackParamList } from "../nav/AppNav";

const imgRectangle1414 =
  "https://www.figma.com/api/mcp/asset/a410d158-5d13-4b6b-bf64-65e6358e919f";
const imgRectangle1352 =
  "https://www.figma.com/api/mcp/asset/6644413a-1586-4377-b94e-8ab6728d7a8e";
const imgSubtract =
  "https://www.figma.com/api/mcp/asset/3a0d4083-e231-4050-9909-1c5edf6a7789";
const imgSubtract2 =
  "https://www.figma.com/api/mcp/asset/edc55ed7-02ba-4327-b3aa-e59763f7ae4c";
const imgSinCurve =
  "https://www.figma.com/api/mcp/asset/792b9f2b-309b-42e1-a7ba-c2caff3a9ed6";
const imgGroup837 =
  "https://www.figma.com/api/mcp/asset/c83d5cbd-768a-48a5-9fc8-93622b08466d";
const imgArrow =
  "https://www.figma.com/api/mcp/asset/9ed88ef0-ee38-4c10-acee-acf3f234008f";
const imgSubtract1 =
  "https://www.figma.com/api/mcp/asset/2e1adab9-1c04-4367-b0f2-ee2917a761bd";
const imgGroup838 =
  "https://www.figma.com/api/mcp/asset/fe16a52c-e17e-43b5-87c1-bcaa8abf3375";
const imgRectangle1353 =
  "https://www.figma.com/api/mcp/asset/70e3ad7f-4fc9-4c32-b9b3-695f4f7d9c3b";
const imgGroup708 =
  "https://www.figma.com/api/mcp/asset/4eab795b-6138-4f88-8c9e-dd514a4ff582";
const imgAdd15 =
  "https://www.figma.com/api/mcp/asset/0f487f6d-4e8f-4d0f-9c0e-1fb4ce742f73";

export const AuthScreen: React.FC = () => {
  const { supabase, supabaseUrl } = useRuntime();
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { width } = useWindowDimensions();
  const scale = useMemo(() => {
    const baseWidth = 430;
    return Math.min(width / baseWidth, 1);
  }, [width]);
  const s = useMemo(() => {
    return (value: number) => Math.round(value * scale);
  }, [scale]);
  const styles = useMemo(() => createStyles(scale), [scale]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [mode, setMode] = useState<"login" | "signup">("login");

  const signIn = async () => {
    setErr(null);

    try {
      // Race Supabase auth against a 10s timeout to prevent infinite hangs
      const { data, error } = await Promise.race([
        supabase.auth.signInWithPassword({
          email,
          password,
        }),
        new Promise<{ data: any; error: any }>((_, reject) =>
          setTimeout(
            () => reject(new Error("Sign-in timed out after 10s")),
            10000,
          ),
        ),
      ]);

      if (error) {
        setErr(error.message);
        return;
      }

      // In E2E we care that auth transitions into the main app. Don't block navigation
      // on any follow-up queries (which can introduce flakes if networking is slow).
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
    <View style={styles.screen}>
      <View
        style={{
          width: s(430),
          height: s(934),
          alignSelf: "center",
        }}
      >
        <View style={styles.background} />
        <Image
          source={{ uri: imgSinCurve }}
          style={[styles.sinCurve, { left: s(-193), top: s(275) }]}
        />

        <View style={[styles.statusBarPill, { left: s(157), top: s(12) }]} />
        <View style={{ position: "absolute", left: s(40), top: s(20) }}>
          <Image
            source={{ uri: imgGroup708 }}
            style={{ width: s(78.5), height: s(14.1) }}
          />
          <Text style={[styles.statusTime, { top: s(0) }]}>9:41</Text>
        </View>

        <View style={{ position: "absolute", left: s(65), top: s(202) }}>
          <Text style={styles.logoText}>
            JUKEB<Text style={styles.logoTextHidden}>O</Text>X
          </Text>
          <Image
            source={{ uri: imgAdd15 }}
            style={{
              width: s(30.4),
              height: s(30.4),
              position: "absolute",
              right: s(-8),
              top: s(-6),
            }}
          />
        </View>

        <View style={[styles.recordGlow, { left: s(41), top: s(126) }]}>
          <Image
            source={{ uri: imgRectangle1414 }}
            style={styles.recordGlowImage}
            blurRadius={20}
          />
        </View>
        <View style={[styles.recordWrap, { left: s(41), top: s(126) }]}>
          <Image source={{ uri: imgSubtract1 }} style={styles.recordSubtract} />
          <View style={styles.recordGroupWrap}>
            <Image source={{ uri: imgGroup838 }} style={styles.recordGroup} />
          </View>
          <View style={styles.recordMaskWrap}>
            <Image
              source={{ uri: imgRectangle1353 }}
              style={styles.recordMask}
              blurRadius={8}
            />
            <Image
              source={{ uri: imgRectangle1352 }}
              style={styles.recordMaskTexture}
              blurRadius={8}
            />
          </View>
          <View style={styles.recordCenterRing} />
          <View style={styles.recordCenterDot} />
          <Image source={{ uri: imgSubtract2 }} style={styles.recordSubtract} />
        </View>

        <View style={[styles.toggleWrap, { left: s(57), top: s(489) }]}>
          <Pressable
            onPress={() => setMode("login")}
            style={[
              styles.togglePill,
              mode === "login" && styles.togglePillActive,
            ]}
          >
            <Typography
              variant="h3"
              color="text.primary"
              fontFamily="Inter-SemiBold"
              fontWeight="600"
              fontSize={s(15.85)}
              lineHeight={1}
            >
              Login
            </Typography>
          </Pressable>
          <Pressable
            onPress={() => setMode("signup")}
            style={[
              styles.togglePill,
              mode === "signup" && styles.togglePillActive,
            ]}
          >
            <Typography
              variant="h3"
              color="text.primary"
              fontFamily="Inter-SemiBold"
              fontWeight="600"
              fontSize={s(15.85)}
              lineHeight={1}
            >
              Sign up
            </Typography>
          </Pressable>
        </View>

        <View style={[styles.inputWrap, { left: s(57), top: s(566.8) }]}>
          <Typography variant="h4" color="text.tertiary" style={styles.inputLabel}>
            username or email
          </Typography>
          <TextInput
            testID={e2eIds.authEmail}
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            placeholder=" "
            placeholderTextColor={colors.text.tertiary}
            style={styles.inputField}
          />
        </View>

        <View style={[styles.inputWrap, { left: s(57), top: s(664.76) }]}>
          <Typography variant="h4" color="text.tertiary" style={styles.inputLabel}>
            password
          </Typography>
          <TextInput
            testID={e2eIds.authPassword}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            placeholder=" "
            placeholderTextColor={colors.text.tertiary}
            style={styles.inputField}
          />
        </View>

        <Pressable
          testID={e2eIds.authSignIn}
          onPress={signIn}
          style={[styles.continueWrap, { left: s(306), top: s(783) }]}
        >
          <View style={styles.continueGlow}>
            <Image
              source={{ uri: imgRectangle1414 }}
              style={styles.continueGlowImage}
              blurRadius={20}
            />
          </View>
          <View style={styles.continueRecord}>
            <View style={styles.continueRecordBase} />
            <Image source={{ uri: imgGroup837 }} style={styles.continueGroup} />
            <View style={styles.continueRingOuter} />
            <View style={styles.continueRingInner} />
            <Image source={{ uri: imgSubtract }} style={styles.continueMask} />
          </View>
          <View style={styles.continueArrowWrap}>
            <Image source={{ uri: imgArrow }} style={styles.continueArrow} />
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
    </View>
  );
};

const createStyles = (scale: number) => {
  const s = (value: number) => Math.round(value * scale);
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background.secondary,
      alignItems: "center",
      justifyContent: "flex-start",
    },
    background: {
      position: "absolute",
      top: 0,
      left: 0,
      width: s(430),
      height: s(934),
      backgroundColor: colors.background.primary,
      borderRadius: s(50),
    },
    sinCurve: {
      position: "absolute",
      width: s(813),
      height: s(1016),
      resizeMode: "contain",
    },
    statusBarPill: {
      position: "absolute",
      width: s(115),
      height: s(31),
      borderRadius: s(40),
      backgroundColor: "black",
    },
    statusTime: {
      position: "absolute",
      left: 0,
      top: 0,
      color: colors.text.primary,
      fontSize: s(18),
      fontWeight: "600",
    },
    logoText: {
      color: colors.text.primary,
      fontSize: s(31.95),
      letterSpacing: s(25.56),
      fontFamily: "Inter-Regular",
    },
    logoTextHidden: {
      color: "rgba(255,255,255,0)",
    },
    recordGlow: {
      position: "absolute",
      width: s(319.6),
      height: s(319.6),
      borderRadius: s(327),
      overflow: "hidden",
    },
    recordGlowImage: {
      width: "100%",
      height: "100%",
      resizeMode: "cover",
    },
    recordWrap: {
      position: "absolute",
      width: s(348.8),
      height: s(348.8),
    },
    recordSubtract: {
      position: "absolute",
      width: s(319.6),
      height: s(319.6),
      left: 0,
      top: s(15),
      resizeMode: "contain",
    },
    recordGroupWrap: {
      position: "absolute",
      width: s(348.8),
      height: s(348.8),
      alignItems: "center",
      justifyContent: "center",
    },
    recordGroup: {
      width: s(334.3),
      height: s(159.1),
      resizeMode: "contain",
      transform: [{ rotate: "-45deg" }],
    },
    recordMaskWrap: {
      position: "absolute",
      width: s(308.9),
      height: s(308.9),
      left: s(20),
      top: s(20),
      borderRadius: s(11),
      overflow: "hidden",
    },
    recordMask: {
      position: "absolute",
      width: "100%",
      height: "100%",
      opacity: 0.5,
    },
    recordMaskTexture: {
      position: "absolute",
      width: "100%",
      height: "100%",
      opacity: 0.3,
    },
    recordCenterRing: {
      position: "absolute",
      width: s(22),
      height: s(22),
      borderRadius: s(327),
      backgroundColor: "rgba(0,0,0,0.1)",
      left: s(163),
      top: s(163),
    },
    recordCenterDot: {
      position: "absolute",
      width: s(11),
      height: s(11),
      borderRadius: s(327),
      backgroundColor: "black",
      left: s(168),
      top: s(168),
    },
    toggleWrap: {
      position: "absolute",
      width: s(316.9),
      height: s(43.2),
      borderRadius: s(17.3),
      borderWidth: s(1.4),
      borderColor: "rgba(255,255,255,0.1)",
      flexDirection: "row",
      alignItems: "center",
      padding: s(5),
      gap: s(8),
    },
    togglePill: {
      flex: 1,
      height: s(31.7),
      borderRadius: s(11.5),
      alignItems: "center",
      justifyContent: "center",
    },
    togglePillActive: {
      backgroundColor: colors.primary[500],
    },
    inputWrap: {
      position: "absolute",
      width: s(316.9),
    },
    inputLabel: {
      fontSize: s(15.8),
      marginBottom: s(6),
      fontFamily: "Inter-Light",
    },
    inputField: {
      height: s(50.4),
      borderRadius: s(17.3),
      borderWidth: s(1.4),
      borderColor: "rgba(255,255,255,0.1)",
      paddingHorizontal: s(14),
      color: colors.text.primary,
      fontSize: s(16),
    },
    continueWrap: {
      position: "absolute",
      width: s(111),
      height: s(111),
    },
    continueGlow: {
      position: "absolute",
      width: s(101.7),
      height: s(101.7),
      left: s(4.5),
      top: s(4.5),
      borderRadius: s(333.5),
      overflow: "hidden",
    },
    continueGlowImage: {
      width: "100%",
      height: "100%",
    },
    continueRecord: {
      position: "absolute",
      width: s(101.3),
      height: s(101.3),
      left: s(4.8),
      top: s(4.8),
      alignItems: "center",
      justifyContent: "center",
    },
    continueRecordBase: {
      position: "absolute",
      width: s(101.3),
      height: s(101.3),
      borderRadius: s(333.5),
      backgroundColor: colors.background.tertiary,
    },
    continueGroup: {
      width: s(106.4),
      height: s(50.6),
      resizeMode: "contain",
      transform: [{ rotate: "-45deg" }],
    },
    continueRingOuter: {
      position: "absolute",
      width: s(42.1),
      height: s(42.1),
      borderRadius: s(333.5),
      backgroundColor: "rgba(255,255,255,0.1)",
    },
    continueRingInner: {
      position: "absolute",
      width: s(37.2),
      height: s(37.2),
      borderRadius: s(333.5),
      backgroundColor: colors.primary[500],
    },
    continueMask: {
      position: "absolute",
      width: s(101.7),
      height: s(101.7),
      resizeMode: "contain",
    },
    continueArrowWrap: {
      position: "absolute",
      width: s(22),
      height: s(22),
      right: s(8),
      bottom: s(8),
      alignItems: "center",
      justifyContent: "center",
    },
    continueArrow: {
      width: s(16),
      height: s(16),
      resizeMode: "contain",
    },
    debugText: {
      position: "absolute",
      left: s(16),
      bottom: s(12),
      color: "rgba(255,255,255,0.4)",
      fontSize: s(10),
    },
    errorText: {
      position: "absolute",
      left: s(16),
      bottom: s(32),
      color: "#EE646B",
      fontSize: s(12),
    },
  });
};
