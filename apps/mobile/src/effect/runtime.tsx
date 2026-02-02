import React, { createContext, useContext, useMemo } from "react";
// import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@acme/supabase-types";
import { supabaseConfig } from "../config/supabase";

type Ctx = {
  supabase: SupabaseClient<Database>;
  supabaseUrl: string;
};

const RuntimeCtx = createContext<Ctx | null>(null);

export const EffectRuntimeProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const cfg = supabaseConfig();

  const supabase = useMemo(
    () =>
      createClient<Database>(cfg.url, cfg.anonKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
      }),
    [cfg.url, cfg.anonKey],
  );

  return (
    <RuntimeCtx.Provider value={{ supabase, supabaseUrl: cfg.url }}>
      {children}
    </RuntimeCtx.Provider>
  );
};

export const useRuntime = () => {
  const v = useContext(RuntimeCtx);
  if (!v) throw new Error("EffectRuntimeProvider missing");
  return v;
};
