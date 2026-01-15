"use client";

import { AuthManager } from "@/components/AuthManager";
import { TaskManager } from "@/components/TaskManager";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase-client";
import { useEffect, useState } from "react";

const Page = () => {
  const [session, setSession] = useState<any>(null);

  const fetchSession = async () => {
    const currentSession = await supabase.auth.getSession();
    console.log(currentSession);
    setSession(currentSession?.data.session);
  };

  useEffect(() => {
    (async () => {
      await fetchSession();
    })();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const logOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className=" bg-black text-white">
      {session ? (
        <div>
          <Button className="cursor-pointer" onClick={logOut}>
            Log out
          </Button>
          <TaskManager session={session} />
        </div>
      ) : (
        <AuthManager />
      )}
    </div>
  );
};

export default Page;
