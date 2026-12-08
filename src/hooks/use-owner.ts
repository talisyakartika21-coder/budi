import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type OwnerState = { signedIn: boolean; isOwner: boolean; email: string | null };

/** Status login pemilik web. Hak hapus tetap dicek ulang oleh database. */
export function useOwner(): OwnerState {
  const [state, setState] = useState<OwnerState>({ signedIn: false, isOwner: false, email: null });

  useEffect(() => {
    let active = true;
    const check = async (userId: string | null, email: string | null) => {
      if (!userId) {
        if (active) setState({ signedIn: false, isOwner: false, email: null });
        return;
      }
      const { data } = await supabase.from("user_roles").select("role").eq("user_id", userId).eq("role", "admin").maybeSingle();
      if (active) setState({ signedIn: true, isOwner: !!data, email });
    };
    void supabase.auth.getSession().then(({ data }) => check(data.session?.user.id ?? null, data.session?.user.email ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      void check(session?.user.id ?? null, session?.user.email ?? null);
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  return state;
}
