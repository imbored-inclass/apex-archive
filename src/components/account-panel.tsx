"use client";

import { useEffect, useState } from "react";
import {
  fetchAccountProgress,
  readLocalProgress,
  syncLocalProgress,
  type GameProgress,
} from "@/lib/progress";
import {
  isSupabaseConfigured,
  supabase,
} from "@/lib/supabase";

export function AccountPanel() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [creatingAccount, setCreatingAccount] = useState(false);
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [progress, setProgress] = useState<GameProgress[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const hydration = window.setTimeout(() => {
      try {
        setProgress(readLocalProgress());
      } catch {
        setMessage("Saved browser progress could not be read.");
      }
    }, 0);

    if (!supabase) return () => window.clearTimeout(hydration);
    void supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        setMessage(error.message);
        return;
      }
      setSessionEmail(data.session?.user.email ?? null);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSessionEmail(session?.user.email ?? null);
    });
    return () => {
      window.clearTimeout(hydration);
      data.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!supabase || !sessionEmail) return;
    let active = true;
    void supabase.auth.getUser().then(async ({ data, error }) => {
      if (error) throw error;
      if (!data.user) return;
      await syncLocalProgress(data.user.id);
      return fetchAccountProgress(data.user.id);
    }).then((rows) => {
      if (active && rows) setProgress(rows);
    }).catch((error: unknown) => {
      if (active) {
        setMessage(error instanceof Error ? error.message : "Could not load synced progress.");
      }
    });
    return () => {
      active = false;
    };
  }, [sessionEmail]);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) {
      setMessage("Connect Supabase to enable account sign-in.");
      return;
    }

    setBusy(true);
    setMessage("");
    try {
      const result = creatingAccount
        ? await supabase.auth.signUp({ email, password })
        : await supabase.auth.signInWithPassword({ email, password });
      if (result.error) throw result.error;
      if (creatingAccount && !result.data.session) {
        setMessage("Check your inbox to confirm your email and finish creating the account.");
      } else {
        setSessionEmail(result.data.user?.email ?? email);
        setMessage("You’re signed in. Your game progress will sync to this account.");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Account request failed.");
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    if (!supabase) return;
    setBusy(true);
    setMessage("");
    const { error } = await supabase.auth.signOut();
    setBusy(false);
    if (error) {
      setMessage(error.message);
      return;
    }
    setSessionEmail(null);
    try {
      setProgress(readLocalProgress());
    } catch {
      setProgress([]);
    }
    setMessage("You’ve signed out. New results will stay in this browser.");
  };

  return (
    <div className="account-layout">
      <section className="account-card">
        <p className="eyebrow">{sessionEmail ? "DRIVER PROFILE / CONNECTED" : "DRIVER PROFILE / ACCOUNT"}</p>
        {sessionEmail ? (
          <>
            <h2>Welcome to your paddock.</h2>
            <p className="account-email">{sessionEmail}</p>
            <p>Game results from this device sync to your account automatically.</p>
            <button className="button button-outline" disabled={busy} onClick={signOut} type="button">
              {busy ? "Signing out…" : "Sign out"}
            </button>
          </>
        ) : (
          <>
            <h2>{creatingAccount ? "Create your account." : "Keep your best laps."}</h2>
            <p>
              Sign in to save game scores and carry your personal bests between
              devices. No account is needed to explore the archive.
            </p>
            {isSupabaseConfigured ? (
              <form className="account-form" onSubmit={submit}>
                <label htmlFor="account-email">Email address</label>
                <input
                  autoComplete="email"
                  id="account-email"
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  type="email"
                  value={email}
                />
                <label htmlFor="account-password">Password</label>
                <input
                  autoComplete={creatingAccount ? "new-password" : "current-password"}
                  id="account-password"
                  minLength={8}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  type="password"
                  value={password}
                />
                <button className="button button-dark" disabled={busy} type="submit">
                  {busy ? "Please wait…" : creatingAccount ? "Create account ↗" : "Sign in ↗"}
                </button>
                <button
                  className="auth-mode-toggle"
                  onClick={() => {
                    setCreatingAccount((value) => !value);
                    setMessage("");
                  }}
                  type="button"
                >
                  {creatingAccount ? "Already registered? Sign in" : "New here? Create an account"}
                </button>
              </form>
            ) : (
              <div className="config-callout">
                <span>SETUP REQUIRED</span>
                <p>
                  Add the Supabase project URL and public anon key to your
                  local environment to enable account creation and cloud sync.
                </p>
              </div>
            )}
          </>
        )}
        {message && <p className="account-message" role="status">{message}</p>}
      </section>
      <section className="progress-card">
        <div className="progress-heading">
          <div>
            <p className="eyebrow">YOUR LAP TIMES</p>
            <h2>Game progress</h2>
          </div>
          <span>{progress.length} RECORDS</span>
        </div>
        {progress.length ? (
          <div className="progress-table">
            {progress.map((item) => (
              <div className="progress-row" key={`${item.game_slug}-${item.difficulty}`}>
                <div>
                  <strong>{item.game_slug.replaceAll("-", " ")}</strong>
                  <span>{item.difficulty} · {item.games_played} {item.games_played === 1 ? "game" : "games"}</span>
                </div>
                <b>{item.best_score}</b>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-progress">
            <span>NO SCORES ON THE BOARD</span>
            <p>Play a game to save your first result here.</p>
          </div>
        )}
      </section>
    </div>
  );
}
