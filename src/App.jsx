import { useState, useEffect, useRef } from "react";
import { COLORS as C, GLASS_1 as g1, GLASS_2 as g2, GLASS_3 as g3, GLASS_NAV as gNav } from "./constants/colors";

const noScrollCSS = `*::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}*{-ms-overflow-style:none;scrollbar-width:none}`;
const noS = { overflow: "auto", scrollbarWidth: "none", msOverflowStyle: "none" };
const screens = ["Splash", "Sign In", "Sign Up", "Home", "AI Results", "Browse", "Item Detail", "Cart", "Checkout", "Tracking", "Profile", "Messages", "Chat", "Retailer"];
const StatusBar = () => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 28px 4px", fontSize: 13, fontWeight: 600, color: C.text }}>
    <span style={{ fontWeight: 700 }}>9:41</span>
    <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
      <svg width="17" height="12" viewBox="0 0 17 12"><rect x="0" y="4" width="3" height="8" rx="1" fill={C.text}/><rect x="4.5" y="2" width="3" height="10" rx="1" fill={C.text}/><rect x="9" y="0" width="3" height="12" rx="1" fill={C.text}/><rect x="13.5" y="0" width="3" height="12" rx="1" fill={C.text} opacity="0.2"/></svg>
      <div style={{ width: 25, height: 12, border: `1.5px solid ${C.text}`, borderRadius: 4, position: "relative" }}>
        <div style={{ position: "absolute", left: 2, top: 2, bottom: 2, width: 15, background: C.confirm, borderRadius: 1.5 }}/>
      </div>
    </div>
  </div>
);
const G = ({ children, style = {}, onClick, r = 20 }) => (
  <div onClick={onClick} style={{ ...g1, borderRadius: r, overflow: "hidden", cursor: onClick ? "pointer" : "default", ...style }}>{children}</div>
);
const G2 = ({ children, style = {}, onClick, r = 22 }) => (
  <div onClick={onClick} style={{ ...g2, borderRadius: r, overflow: "hidden", cursor: onClick ? "pointer" : "default", ...style }}>{children}</div>
);
const G3 = ({ children, style = {}, r = 24 }) => (
  <div style={{ ...g3, borderRadius: r, overflow: "hidden", ...style }}>{children}</div>
);
const HS = ({ children, style = {} }) => (
  <div style={{ display: "flex", gap: 8, overflowX: "auto", ...noS, ...style }}>{children}</div>
);
const Chip = ({ label, active, onClick }) => (
  <div onClick={onClick} style={{ padding: "7px 16px", borderRadius: 20, fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", cursor: "pointer", ...(active ? { background: C.accent, color: C.white, border: "none", boxShadow: "0 2px 12px rgba(138,154,186,0.35)" } : { ...g1, color: C.text }) }}>{label}</div>
);
const Btn = ({ children, onClick, style = {} }) => (
  <button onClick={onClick} style={{ width: "100%", padding: 16, background: `linear-gradient(135deg, ${C.accent}, #7A8AAA)`, color: C.white, border: "none", borderRadius: 18, fontSize: 16, fontWeight: 600, cursor: "pointer", boxShadow: "0 6px 24px rgba(138,154,186,0.35), inset 0 1px 0 rgba(255,255,255,0.25)", letterSpacing: -0.2, ...style }}>{children}</button>
);
const ProductCard = ({ name, store, price, discount, variant, onTap, compact }) => (
  <G onClick={onTap} r={18} style={{ minWidth: compact ? 152 : "auto", maxWidth: compact ? 152 : "auto", flexShrink: 0, flex: compact ? "none" : 1 }}>
    <div style={{ height: compact ? 130 : 140, background: "linear-gradient(145deg, #E3E0DC 0%, #D9D6D1 100%)", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: compact ? 40 : 50, height: compact ? 40 : 50, borderRadius: 14, background: "rgba(138,154,186,0.15)" }}/>
      {discount && <span style={{ position: "absolute", top: 8, left: 8, background: C.highlight, color: C.white, fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 10 }}>{discount}</span>}
      <div style={{ position: "absolute", top: 8, right: 8, ...g2, borderRadius: "50%", width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={C.text} strokeWidth="2.5"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
      </div>
    </div>
    <div style={{ padding: "10px 12px 12px" }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{name}</div>
      <div style={{ fontSize: 11, color: C.muted, marginBottom: 1 }}>{store}</div>
      {variant && <div style={{ fontSize: 10, color: C.accent, marginBottom: 2 }}>{variant}</div>}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
        <span style={{ fontSize: 15, fontWeight: 700, color: C.text }}>${price}</span>
        <div style={{ background: C.accent, borderRadius: 10, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 2px 8px rgba(138,154,186,0.3)" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill={C.white}><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
        </div>
      </div>
    </div>
  </G>
);
/* ===== FLOATING NAV BAR ===== */
const FloatingNav = ({ active, onNav }) => {
  const tabs = [
    { label: "Home", icon: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z", nav: 3 },
    { label: "Browse", icon: "M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 0v4h4V4h-4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z", nav: 5 },
    { label: "AI", icon: null, nav: 3 },
    { label: "Cart", icon: "M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM7.17 14.75l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0020 4.5H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 15.37 5.48 17 7 17h12v-2H7.42c-.14 0-.25-.11-.25-.25z", nav: 7 },
    { label: "Account", icon: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z", nav: 10 },
  ];
  return (
    <div style={{ position: "absolute", bottom: 14, left: 16, right: 16, zIndex: 100 }}>
      <div style={{ ...gNav, borderRadius: 32, display: "flex", justifyContent: "space-around", alignItems: "center", padding: "8px 6px" }}>
        {tabs.map((t, i) => {
          const isA = t.nav === active || (t.nav === 3 && (active === 3 || active === 4));
          if (i === 2) return (
            <button key={i} onClick={() => onNav(3)} style={{ background: "none", border: "none", display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer", padding: 0, marginTop: -28 }}>
              <div style={{ width: 52, height: 52, borderRadius: "50%", background: `linear-gradient(140deg, ${C.accent}, #6E7E9E)`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 32px rgba(138,154,186,0.5), 0 2px 6px rgba(0,0,0,0.1)" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill={C.white}><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-3 12H7v-2h10v2zm0-3H7V9h10v2zm0-3H7V6h10v2z"/></svg>
              </div>
            </button>
          );
          return (
            <button key={i} onClick={() => onNav(t.nav)} style={{ background: "none", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, cursor: "pointer", padding: "6px 14px" }}>
              <svg width="21" height="21" viewBox="0 0 24 24" fill={isA ? C.accent : C.muted} opacity={isA ? 1 : 0.5}><path d={t.icon}/></svg>
              <span style={{ fontSize: 9, fontWeight: isA ? 700 : 500, color: isA ? C.accent : C.muted, opacity: isA ? 1 : 0.6 }}>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
const InputBar = ({ onSubmit, placeholder = "Write your list here!" }) => {
  const [val, setVal] = useState("");
  return (
    <div style={{ padding: "6px 16px 8px" }}>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <G3 r={28} style={{ flex: 1, padding: "11px 18px", display: "flex", alignItems: "center" }}>
          <input value={val} onChange={e => setVal(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && val.trim()) { onSubmit(val.trim()); setVal(""); }}} placeholder={placeholder} style={{ border: "none", outline: "none", flex: 1, fontSize: 14, background: "transparent", color: C.text }}/>
        </G3>
        <div onClick={() => { if (val.trim()) { onSubmit(val.trim()); setVal(""); }}} style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(140deg, ${C.accent}, #6E7E9E)`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 4px 18px rgba(138,154,186,0.4), inset 0 1px 0 rgba(255,255,255,0.25)", flexShrink: 0 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill={C.white}><path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5-3c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-2.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>
        </div>
      </div>
    </div>
  );
};
/* ====== SPLASH SCREEN ====== */
const SplashScreen = ({ onFinish }) => {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 400);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setPhase(3), 2000);
    const t4 = setTimeout(() => onFinish(), 3200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, []);
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "linear-gradient(165deg, #E8E6E3 0%, #DDD9D5 35%, #D5D1CC 65%, #E2DFDB 100%)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle, ${C.accent}18 0%, transparent 70%)`, top: "20%", left: "50%", transform: "translate(-50%, -50%)", opacity: phase >= 1 ? 1 : 0, transition: "opacity 0.8s ease" }}/>
      <div style={{ position: "absolute", width: 200, height: 200, borderRadius: "50%", background: `radial-gradient(circle, ${C.highlight}10 0%, transparent 70%)`, bottom: "25%", right: "15%", opacity: phase >= 2 ? 1 : 0, transition: "opacity 0.8s ease" }}/>
      <div style={{ opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? "scale(1) translateY(0)" : "scale(0.8) translateY(12px)", transition: "all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)", marginBottom: 20 }}>
        <div style={{ width: 80, height: 80, borderRadius: 24, background: `linear-gradient(140deg, ${C.accent}, #6E7E9E)`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 12px 48px rgba(138,154,186,0.45), 0 4px 12px rgba(0,0,0,0.08)" }}>
          <span style={{ fontSize: 36, fontWeight: 800, color: C.white, letterSpacing: -2 }}>B</span>
        </div>
      </div>
      <div style={{ opacity: phase >= 2 ? 1 : 0, transform: phase >= 2 ? "translateY(0)" : "translateY(10px)", transition: "all 0.6s ease" }}>
        <div style={{ fontSize: 34, fontWeight: 800, color: C.text, letterSpacing: -1.5 }}>Bazaarly</div>
        <div style={{ fontSize: 13, color: C.muted, textAlign: "center", marginTop: 4, fontWeight: 500, letterSpacing: 0.5 }}>The Digital Bazaar Next Door</div>
      </div>
      <div style={{ position: "absolute", bottom: 100, opacity: phase >= 2 && phase < 3 ? 1 : 0, transition: "opacity 0.4s ease" }}>
        <div style={{ display: "flex", gap: 6 }}>
          {[0,1,2].map(i => (
            <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: C.accent, opacity: 0.3, animation: `splashPulse 1s ease-in-out ${i * 0.2}s infinite` }}/>
          ))}
        </div>
      </div>
      <style>{`@keyframes splashPulse { 0%,100% { opacity: 0.3; transform: scale(1); } 50% { opacity: 1; transform: scale(1.3); } }`}</style>
    </div>
  );
};
/* ====== SIGN IN SCREEN ====== */
const SignInScreen = ({ onSignIn, onGoSignUp }) => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "linear-gradient(180deg, #E8E6E3 0%, #DEDAD6 50%, #E2DFDB 100%)" }}>
      <div style={{ flex: 1, ...noS, overflowY: "auto", padding: "0 24px" }}>
        <div style={{ paddingTop: 40, marginBottom: 32 }}>
          <div style={{ width: 52, height: 52, borderRadius: 16, background: `linear-gradient(140deg, ${C.accent}, #6E7E9E)`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 32px rgba(138,154,186,0.35)", marginBottom: 24 }}>
            <span style={{ fontSize: 24, fontWeight: 800, color: C.white, letterSpacing: -1 }}>B</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: C.text, letterSpacing: -0.8, lineHeight: 1.15 }}>Welcome back</div>
          <div style={{ fontSize: 15, color: C.muted, marginTop: 6 }}>Sign in to continue to Bazaarly</div>
        </div>
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.text, marginBottom: 6, paddingLeft: 4 }}>Email</div>
          <G3 r={16} style={{ padding: "13px 16px", display: "flex", alignItems: "center", gap: 10 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill={C.muted} opacity="0.5"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" style={{ border: "none", outline: "none", flex: 1, fontSize: 15, background: "transparent", color: C.text }}/>
          </G3>
        </div>
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.text, marginBottom: 6, paddingLeft: 4 }}>Password</div>
          <G3 r={16} style={{ padding: "13px 16px", display: "flex", alignItems: "center", gap: 10 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill={C.muted} opacity="0.5"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>
            <input value={pass} onChange={e => setPass(e.target.value)} type={showPass ? "text" : "password"} placeholder="Enter password" style={{ border: "none", outline: "none", flex: 1, fontSize: 15, background: "transparent", color: C.text }}/>
            <svg onClick={() => setShowPass(!showPass)} width="18" height="18" viewBox="0 0 24 24" fill={C.muted} opacity="0.4" style={{ cursor: "pointer" }}><path d={showPass ? "M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" : "M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46A11.804 11.804 0 001 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"}/></svg>
          </G3>
        </div>
        <div style={{ textAlign: "right", marginBottom: 24, paddingRight: 4 }}>
          <span style={{ fontSize: 13, color: C.accent, fontWeight: 600, cursor: "pointer" }}>Forgot password?</span>
        </div>
        <Btn onClick={onSignIn}>Sign in</Btn>
        <div style={{ display: "flex", alignItems: "center", gap: 14, margin: "24px 0" }}>
          <div style={{ flex: 1, height: 1, background: "rgba(0,0,0,0.08)" }}/>
          <span style={{ fontSize: 12, color: C.muted }}>or continue with</span>
          <div style={{ flex: 1, height: 1, background: "rgba(0,0,0,0.08)" }}/>
        </div>
        <div style={{ display: "flex", gap: 10, marginBottom: 32 }}>
          {[
            { name: "Google", icon: <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg> },
            { name: "Apple", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill={C.text}><path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.32 2.32-1.55 4.3-3.74 4.25z"/></svg> },
          ].map((s, i) => (
            <G3 key={i} r={16} style={{ flex: 1, padding: "13px 0", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, cursor: "pointer" }}>
              {s.icon}
              <span style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{s.name}</span>
            </G3>
          ))}
        </div>
        <div style={{ textAlign: "center", paddingBottom: 30 }}>
          <span style={{ fontSize: 14, color: C.muted }}>New to Bazaarly? </span>
          <span onClick={onGoSignUp} style={{ fontSize: 14, color: C.accent, fontWeight: 700, cursor: "pointer" }}>Create account</span>
        </div>
      </div>
    </div>
  );
};
/* ====== SIGN UP SCREEN ====== */
const SignUpScreen = ({ onSignUp, onGoSignIn }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [agreed, setAgreed] = useState(false);
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "linear-gradient(180deg, #E8E6E3 0%, #DEDAD6 50%, #E2DFDB 100%)" }}>
      <div style={{ flex: 1, ...noS, overflowY: "auto", padding: "0 24px" }}>
        <div style={{ paddingTop: 40, marginBottom: 28 }}>
          <div style={{ width: 52, height: 52, borderRadius: 16, background: `linear-gradient(140deg, ${C.accent}, #6E7E9E)`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 32px rgba(138,154,186,0.35)", marginBottom: 24 }}>
            <span style={{ fontSize: 24, fontWeight: 800, color: C.white, letterSpacing: -1 }}>B</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: C.text, letterSpacing: -0.8, lineHeight: 1.15 }}>Create account</div>
          <div style={{ fontSize: 15, color: C.muted, marginTop: 6 }}>Join your neighborhood marketplace</div>
        </div>
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.text, marginBottom: 6, paddingLeft: 4 }}>Full name</div>
          <G3 r={16} style={{ padding: "13px 16px", display: "flex", alignItems: "center", gap: 10 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill={C.muted} opacity="0.5"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" style={{ border: "none", outline: "none", flex: 1, fontSize: 15, background: "transparent", color: C.text }}/>
          </G3>
        </div>
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.text, marginBottom: 6, paddingLeft: 4 }}>Email</div>
          <G3 r={16} style={{ padding: "13px 16px", display: "flex", alignItems: "center", gap: 10 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill={C.muted} opacity="0.5"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" style={{ border: "none", outline: "none", flex: 1, fontSize: 15, background: "transparent", color: C.text }}/>
          </G3>
        </div>
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.text, marginBottom: 6, paddingLeft: 4 }}>Password</div>
          <G3 r={16} style={{ padding: "13px 16px", display: "flex", alignItems: "center", gap: 10 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill={C.muted} opacity="0.5"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>
            <input value={pass} onChange={e => setPass(e.target.value)} type={showPass ? "text" : "password"} placeholder="Min 8 characters" style={{ border: "none", outline: "none", flex: 1, fontSize: 15, background: "transparent", color: C.text }}/>
            <svg onClick={() => setShowPass(!showPass)} width="18" height="18" viewBox="0 0 24 24" fill={C.muted} opacity="0.4" style={{ cursor: "pointer" }}><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
          </G3>
          <div style={{ display: "flex", gap: 4, marginTop: 8, paddingLeft: 4 }}>
            {[0,1,2,3].map(i => (
              <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: pass.length > i * 3 ? (pass.length > 10 ? C.confirm : pass.length > 6 ? C.highlight : C.decline) : "rgba(0,0,0,0.06)" }}/>
            ))}
          </div>
        </div>
        <div onClick={() => setAgreed(!agreed)} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 24, cursor: "pointer", padding: "0 4px" }}>
          <div style={{ width: 20, height: 20, borderRadius: 6, flexShrink: 0, marginTop: 1, ...(agreed ? { background: `linear-gradient(135deg, ${C.accent}, #6E7E9E)`, border: "none" } : { ...g3 }), display: "flex", alignItems: "center", justifyContent: "center" }}>
            {agreed && <svg width="12" height="12" viewBox="0 0 24 24" fill={C.white}><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>}
          </div>
          <span style={{ fontSize: 13, color: C.muted, lineHeight: 1.5 }}>I agree to the <span style={{ color: C.accent, fontWeight: 600 }}>Terms of Service</span> and <span style={{ color: C.accent, fontWeight: 600 }}>Privacy Policy</span></span>
        </div>
        <Btn onClick={onSignUp} style={{ opacity: agreed ? 1 : 0.5 }}>Create account</Btn>
        <div style={{ display: "flex", alignItems: "center", gap: 14, margin: "24px 0" }}>
          <div style={{ flex: 1, height: 1, background: "rgba(0,0,0,0.08)" }}/>
          <span style={{ fontSize: 12, color: C.muted }}>or sign up with</span>
          <div style={{ flex: 1, height: 1, background: "rgba(0,0,0,0.08)" }}/>
        </div>
        <div style={{ display: "flex", gap: 10, marginBottom: 32 }}>
          {["Google", "Apple"].map((s, i) => (
            <G3 key={i} r={16} style={{ flex: 1, padding: "13px 0", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, cursor: "pointer" }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{s}</span>
            </G3>
          ))}
        </div>
        <div style={{ textAlign: "center", paddingBottom: 30 }}>
          <span style={{ fontSize: 14, color: C.muted }}>Already have an account? </span>
          <span onClick={onGoSignIn} style={{ fontSize: 14, color: C.accent, fontWeight: 700, cursor: "pointer" }}>Sign in</span>
        </div>
      </div>
    </div>
  );
};
/* ====== MESSAGES LIST SCREEN ====== */
const MessagesScreen = ({ onNav, onOpenChat }) => {
  const convos = [
    { store: "Kensington Goods", last: "Yes, the matte black is back in stock!", time: "2m", unread: 2, online: true },
    { store: "Queen West Living", last: "We can hold that for you until 5pm", time: "18m", unread: 0, online: true },
    { store: "Parkdale Apothecary", last: "Photo attached", time: "1h", unread: 1, online: false },
    { store: "Junction Home", last: "That item ships next Tuesday", time: "3h", unread: 0, online: false },
    { store: "Leslieville Pottery", last: "You: Do you do custom glazes?", time: "1d", unread: 0, online: false },
  ];
  return (
    <div style={{ flex: 1, ...noS, overflowY: "auto", background: "linear-gradient(180deg, #E8E6E3 0%, #DEDAD6 50%, #E2DFDB 100%)" }}>
      <div style={{ padding: "10px 20px 6px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, color: C.text }}>Messages</div>
          <div style={{ fontSize: 12, color: C.muted }}>{convos.filter(c => c.unread).length} unread</div>
        </div>
        <G2 r={50} style={{ width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill={C.text}><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12zm-8-4h2v2h-2zm0-6h2v4h-2z"/></svg>
        </G2>
      </div>
      <div style={{ padding: "8px 16px 12px" }}>
        <G3 r={14} style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill={C.muted} opacity="0.5"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
          <span style={{ fontSize: 14, color: C.muted, opacity: 0.5 }}>Search conversations</span>
        </G3>
      </div>
      <div style={{ padding: "0 16px 90px" }}>
        {convos.map((c, i) => (
          <G2 key={i} onClick={() => onOpenChat(c.store)} r={18} style={{ padding: "12px 14px", marginBottom: 6, cursor: "pointer" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ position: "relative", flexShrink: 0 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(210,206,200,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 18, fontWeight: 700, color: C.muted }}>{c.store[0]}</span>
                </div>
                {c.online && <div style={{ position: "absolute", bottom: -1, right: -1, width: 14, height: 14, borderRadius: "50%", background: C.confirm, border: "2.5px solid #E2DFDB" }}/>}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                  <span style={{ fontSize: 14, fontWeight: c.unread ? 700 : 600, color: C.text }}>{c.store}</span>
                  <span style={{ fontSize: 11, color: c.unread ? C.accent : C.muted, fontWeight: c.unread ? 600 : 400 }}>{c.time}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: 13, color: c.unread ? C.text : C.muted, fontWeight: c.unread ? 500 : 400, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 210 }}>{c.last}</div>
                  {c.unread > 0 && (
                    <div style={{ minWidth: 20, height: 20, borderRadius: 10, background: `linear-gradient(135deg, ${C.accent}, #6E7E9E)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginLeft: 8 }}>
                      <span style={{ fontSize: 10, fontWeight: 700, color: C.white }}>{c.unread}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </G2>
        ))}
      </div>
    </div>
  );
};
/* ====== CHAT SCREEN ====== */
const ChatScreen = ({ store, onBack }) => {
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([
    { from: "user", text: "Hi! Do you have the ceramic ash tray in matte black?", time: "1:28 AM" },
    { from: "store", text: "Hey! Let me check for you real quick.", time: "1:29 AM" },
    { from: "store", text: "Yes, the matte black is back in stock! We got a new batch yesterday.", time: "1:31 AM" },
    { from: "store", text: "Would you like me to hold one for you?", time: "1:31 AM" },
  ]);
  const scrollRef = useRef(null);
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);
  const send = () => {
    if (!msg.trim()) return;
    setMessages(prev => [...prev, { from: "user", text: msg.trim(), time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }]);
    setMsg("");
  };
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "linear-gradient(180deg, #E8E6E3 0%, #DEDAD6 50%, #E2DFDB 100%)", overflow: "hidden" }}>
      <div style={{ ...g3, borderRadius: 0, padding: "8px 16px 10px", display: "flex", alignItems: "center", gap: 12, borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        <G2 onClick={onBack} r={50} style={{ width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill={C.text}><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </G2>
        <div style={{ position: "relative", flexShrink: 0 }}>
          <div style={{ width: 38, height: 38, borderRadius: 12, background: "rgba(210,206,200,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 16, fontWeight: 700, color: C.muted }}>{store[0]}</span>
          </div>
          <div style={{ position: "absolute", bottom: -1, right: -1, width: 12, height: 12, borderRadius: "50%", background: C.confirm, border: "2px solid #E2DFDB" }}/>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>{store}</div>
          <div style={{ fontSize: 11, color: C.confirm, fontWeight: 500 }}>Online now</div>
        </div>
        <G2 r={50} style={{ width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill={C.muted}><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>
        </G2>
      </div>
      <div style={{ padding: "8px 16px 4px" }}>
        <HS style={{ gap: 6 }}>
          {["Ask about product", "Check availability", "Request photo", "Store hours"].map((q, i) => (
            <G key={i} onClick={() => { setMsg(q === "Ask about product" ? "Do you carry " : q === "Check availability" ? "Is this still available: " : q === "Request photo" ? "Could you send a photo of " : "What are your store hours?"); }} r={12} style={{ padding: "6px 12px", fontSize: 11, fontWeight: 500, color: C.accent, whiteSpace: "nowrap", cursor: "pointer", flexShrink: 0 }}>
              {q}
            </G>
          ))}
        </HS>
      </div>
      <div ref={scrollRef} style={{ flex: 1, ...noS, overflowY: "auto", padding: "8px 16px" }}>
        <div style={{ textAlign: "center", marginBottom: 12 }}>
          <span style={{ fontSize: 11, color: C.muted, background: "rgba(221,224,232,0.35)", padding: "3px 12px", borderRadius: 10 }}>Today</span>
        </div>
        {messages.map((m, i) => {
          const isUser = m.from === "user";
          const showAvatar = !isUser && (i === 0 || messages[i - 1].from !== "store");
          return (
            <div key={i} style={{ display: "flex", justifyContent: isUser ? "flex-end" : "flex-start", marginBottom: 4, gap: 8, alignItems: "flex-end" }}>
              {!isUser && (
                <div style={{ width: 26, height: 26, borderRadius: 8, background: showAvatar ? "rgba(210,206,200,0.5)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {showAvatar && <span style={{ fontSize: 10, fontWeight: 700, color: C.muted }}>{store[0]}</span>}
                </div>
              )}
              <div style={{ maxWidth: "75%", padding: "10px 14px", borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px", ...(isUser ? { background: `linear-gradient(135deg, ${C.accent}, #6E7E9E)`, color: C.white, boxShadow: "0 3px 14px rgba(138,154,186,0.25)" } : { ...g3, color: C.text }) }}>
                <div style={{ fontSize: 14, lineHeight: 1.45 }}>{m.text}</div>
                <div style={{ fontSize: 10, opacity: 0.6, textAlign: isUser ? "right" : "left", marginTop: 3 }}>{m.time}{isUser && " ✓✓"}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ padding: "8px 12px 14px", borderTop: "1px solid rgba(0,0,0,0.04)" }}>
        <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
          <G2 r={50} style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill={C.muted}><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
          </G2>
          <G2 r={50} style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill={C.muted}><path d="M12 12m-3.2 0a3.2 3.2 0 106.4 0 3.2 3.2 0 10-6.4 0M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/></svg>
          </G2>
          <G3 r={22} style={{ flex: 1, padding: "10px 16px", display: "flex", alignItems: "center" }}>
            <input value={msg} onChange={e => setMsg(e.target.value)} onKeyDown={e => { if (e.key === "Enter") send(); }} placeholder="Type a message..." style={{ border: "none", outline: "none", flex: 1, fontSize: 14, background: "transparent", color: C.text }}/>
          </G3>
          <div onClick={send} style={{ width: 40, height: 40, borderRadius: "50%", background: msg.trim() ? `linear-gradient(140deg, ${C.accent}, #6E7E9E)` : "rgba(138,154,186,0.15)", display: "flex", alignItems: "center", justifyContent: "center", cursor: msg.trim() ? "pointer" : "default", boxShadow: msg.trim() ? "0 4px 14px rgba(138,154,186,0.35)" : "none", flexShrink: 0, transition: "all 0.2s ease" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill={msg.trim() ? C.white : C.muted} style={{ transform: "rotate(-45deg)", marginLeft: 2 }}><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
          </div>
        </div>
      </div>
    </div>
  );
};
/* ====== EXISTING SCREENS ====== */
const HomeScreen = ({ onNav }) => (
  <div style={{ flex: 1, ...noS, overflowY: "auto", background: 'linear-gradient(180deg, #E8E6E3 0%, #DEDAD6 50%, #E2DFDB 100%)' }}>
    <div style={{ padding: "10px 20px 6px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div>
        <div style={{ fontSize: 11, color: C.muted, fontWeight: 500 }}>Delivering to</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: C.text, display: "flex", alignItems: "center", gap: 4 }}>Queen St W, Toronto <svg width="10" height="10" viewBox="0 0 24 24" fill={C.highlight}><path d="M7 10l5 5 5-5z"/></svg></div>
      </div>
      <G2 onClick={() => onNav(11)} r={50} style={{ width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill={C.text}><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-3 12H7v-2h10v2zm0-3H7V9h10v2zm0-3H7V6h10v2z"/></svg>
        <div style={{ position: "absolute", top: 4, right: 4, width: 10, height: 10, borderRadius: "50%", background: C.highlight, border: "2px solid #E2DFDB" }}/>
      </G2>
    </div>
    <HS style={{ padding: "6px 20px 14px", gap: 14 }}>
      {[["Fashion","👗"],["Home","🏠"],["Beauty","💄"],["Food","🍔"],["Tech","📱"],["Books","📚"],["Kids","🧸"]].map(([l,e],i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, minWidth: 56, cursor: "pointer" }}>
          <G2 r={16} style={{ width: 50, height: 50, display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 21 }}>{e}</span></G2>
          <span style={{ fontSize: 10, color: C.text, fontWeight: 500 }}>{l}</span>
        </div>
      ))}
    </HS>
    <div style={{ padding: "0 16px 14px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
      {[{n:"Featured brands",c:C.accent},{n:"Top selling",c:C.confirm},{n:"New arrivals",c:C.highlight},{n:"Near you",c:"#7A6B9A"}].map((d,i) => (
        <G2 key={i} r={18} style={{ padding: "24px 14px 16px", background: `linear-gradient(145deg, ${d.c}20, rgba(255,255,255,0.5))` }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{d.n}</span>
        </G2>
      ))}
    </div>
    <div style={{ padding: "0 16px 10px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 16, fontWeight: 700, color: C.text }}>Top selling</span>
        <span style={{ fontSize: 12, color: C.accent, fontWeight: 600 }}>See all</span>
      </div>
      <HS style={{ gap: 10 }}>
        <ProductCard name="Ceramic Ash Tray" store="Kensington Goods" price="24.99" discount="-15%" compact onTap={() => onNav(6)}/>
        <ProductCard name="Linen Throw" store="Queen West Living" price="38.00" compact onTap={() => onNav(6)}/>
        <ProductCard name="Soy Candle Set" store="Parkdale" price="19.50" compact onTap={() => onNav(6)}/>
      </HS>
    </div>
    <div style={{ padding: "8px 16px 10px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 16, fontWeight: 700, color: C.text }}>Most loved</span>
        <span style={{ fontSize: 12, color: C.accent, fontWeight: 600 }}>See all</span>
      </div>
      <HS style={{ gap: 10 }}>
        <ProductCard name="Handmade Mug" store="Leslieville Pottery" price="32.00" compact onTap={() => onNav(6)}/>
        <ProductCard name="Vintage Record" store="Kensington Vinyl" price="18.00" discount="-20%" compact onTap={() => onNav(6)}/>
      </HS>
    </div>
    <div style={{ height: 110 }}/>
    <div style={{ position: "sticky", bottom: 68 }}><InputBar onSubmit={() => onNav(4)}/></div>
    <div style={{ height: 10 }}/>
  </div>
);
const AIResultsScreen = ({ onNav }) => {
  const [selStore, setSelStore] = useState(null);
  const [q, setQ] = useState("Ash tray");
  const stores = ["Kensington Goods", "Queen West Living", "Parkdale Apothecary", "Junction Home"];
  const all = [
    { name: "Ceramic Ash Tray", store: "Kensington Goods", price: "24.99", variant: "Matte black", discount: "-15%" },
    { name: "Glass Ash Tray", store: "Kensington Goods", price: "18.00", variant: "Clear" },
    { name: "Brass Ash Tray", store: "Queen West Living", price: "32.00", variant: "Antique" },
    { name: "Marble Ash Tray", store: "Queen West Living", price: "45.00", variant: "White" },
    { name: "Wooden Ash Tray", store: "Parkdale Apothecary", price: "22.50", variant: "Walnut" },
    { name: "Concrete Ash Tray", store: "Junction Home", price: "28.00", variant: "Grey" },
    { name: "Copper Ash Tray", store: "Junction Home", price: "36.00", variant: "Hammered" },
  ];
  const filtered = selStore ? all.filter(p => p.store === selStore) : all;
  return (
    <div style={{ flex: 1, ...noS, overflowY: "auto", background: 'linear-gradient(180deg, #E8E6E3 0%, #DEDAD6 50%, #E2DFDB 100%)' }}>
      <div style={{ padding: "10px 20px 6px" }}>
        <div style={{ fontSize: 11, color: C.muted, fontWeight: 500 }}>Delivering to</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: C.text }}>Queen St W, Toronto</div>
      </div>
      <HS style={{ padding: "4px 20px 10px", gap: 12 }}>
        {[["Fashion","👗"],["Home","🏠"],["Beauty","💄"],["Food","🍔"],["Tech","📱"]].map(([l,e],i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, minWidth: 52, cursor: "pointer" }}>
            <G2 r={14} style={{ width: 46, height: 46, display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 19 }}>{e}</span></G2>
            <span style={{ fontSize: 10, color: C.text, fontWeight: 500 }}>{l}</span>
          </div>
        ))}
      </HS>
      <div style={{ display: "flex", justifyContent: "flex-end", padding: "4px 16px 6px" }}>
        <div style={{ padding: "10px 16px", borderRadius: "20px 20px 4px 20px", background: `linear-gradient(135deg, ${C.accent}, #6E7E9E)`, color: C.white, fontSize: 14, fontWeight: 500, maxWidth: "70%", boxShadow: "0 3px 14px rgba(138,154,186,0.35)" }}>
          {q}<div style={{ fontSize: 10, opacity: 0.7, textAlign: "right", marginTop: 3 }}>1:31 AM ✓✓</div>
        </div>
      </div>
      <HS style={{ padding: "6px 16px 8px" }}>
        <Chip label="All" active={!selStore} onClick={() => setSelStore(null)}/><Chip label="Home"/><Chip label="Handmade"/><Chip label="Under $30"/><Chip label="Top rated"/>
      </HS>
      <HS style={{ padding: "0 16px 10px" }}>
        {stores.map((s, i) => (
          <G2 key={i} onClick={() => setSelStore(selStore === s ? null : s)} r={16} style={{ minWidth: 146, flexShrink: 0, padding: "10px 12px", display: "flex", alignItems: "center", gap: 8, border: selStore === s ? `1.5px solid ${C.accent}` : g2.border, background: selStore === s ? "rgba(221,224,232,0.45)" : g2.background }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: "rgba(210,206,200,0.5)", flexShrink: 0 }}/>
            <div style={{ overflow: "hidden" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s}</div>
              <div style={{ fontSize: 10, color: C.muted }}>0.{i+4} km</div>
            </div>
          </G2>
        ))}
      </HS>
      <div style={{ padding: "4px 16px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {filtered.map((p, i) => <ProductCard key={`${p.name}-${selStore}`} name={p.name} store={p.store} price={p.price} variant={p.variant} discount={p.discount} onTap={() => onNav(6)}/>)}
      </div>
      <div style={{ height: 120 }}/>
      <div style={{ position: "sticky", bottom: 68 }}><InputBar onSubmit={v => setQ(v)} placeholder="Ask for something else..."/></div>
      <div style={{ height: 10 }}/>
    </div>
  );
};
const BrowseScreen = ({ onNav }) => {
  const [q, setQ] = useState("");
  return (
    <div style={{ flex: 1, ...noS, overflowY: "auto", background: 'linear-gradient(180deg, #E8E6E3 0%, #DEDAD6 50%, #E2DFDB 100%)' }}>
      <div style={{ padding: "10px 16px 8px" }}>
        <div style={{ fontSize: 22, fontWeight: 700, color: C.text, marginBottom: 10 }}>Discover</div>
        <G3 r={16} style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill={C.muted}><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search items, stores, categories..." style={{ border: "none", outline: "none", flex: 1, fontSize: 14, background: "transparent", color: C.text }}/>
          {q && <svg onClick={() => setQ("")} width="16" height="16" viewBox="0 0 24 24" fill={C.muted} style={{ cursor: "pointer" }}><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>}
        </G3>
      </div>
      {!q ? (
        <>
          <div style={{ padding: "8px 16px 6px", fontSize: 15, fontWeight: 700, color: C.text }}>Categories</div>
          <div style={{ padding: "0 16px 16px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[{n:"Home & Living",e:"🏠",c:C.accent},{n:"Fashion",e:"👗",c:"#8A7ABA"},{n:"Electronics",e:"📱",c:C.confirm},{n:"Beauty",e:"💄",c:C.highlight},{n:"Books",e:"📚",c:"#6B8A7A"},{n:"Food & Drink",e:"🍔",c:C.decline}].map((cat,i) => (
              <G2 key={i} r={18} style={{ padding: 14, display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 42, height: 42, borderRadius: 14, background: `${cat.c}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{cat.e}</div>
                <div><div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{cat.n}</div><div style={{ fontSize: 10, color: C.muted }}>12 stores</div></div>
              </G2>
            ))}
          </div>
          <div style={{ padding: "0 16px 6px", fontSize: 15, fontWeight: 700, color: C.text }}>Featured stores</div>
          <div style={{ padding: "0 16px 16px" }}>
            {["Kensington Goods","Queen West Living","Parkdale Apothecary"].map((s,i) => (
              <G2 key={i} r={18} style={{ padding: "12px 14px", display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                <div style={{ width: 44, height: 44, borderRadius: 14, background: "rgba(210,206,200,0.5)", flexShrink: 0 }}/>
                <div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{s}</div><div style={{ fontSize: 11, color: C.muted }}>Home · 0.{i+5} km</div></div>
                <G r={10} style={{ padding: "4px 10px", fontSize: 11, fontWeight: 600, color: C.confirm }}>Open</G>
              </G2>
            ))}
          </div>
          <div style={{ padding: "0 16px 6px", fontSize: 15, fontWeight: 700, color: C.text }}>Trending</div>
          <div style={{ padding: "0 16px 80px", display: "flex", flexWrap: "wrap", gap: 8 }}>
            {["Handmade ceramics","Vinyl records","Local honey","Vintage clothing","Artisan soap","Plants"].map((t,i) => <Chip key={i} label={t} onClick={() => setQ(t)}/>)}
          </div>
        </>
      ) : (
        <div style={{ padding: "8px 16px" }}>
          <HS style={{ marginBottom: 12 }}><Chip label="All" active/><Chip label="Under $25"/><Chip label="Near me"/><Chip label="In stock"/></HS>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, paddingBottom: 80 }}>
            <ProductCard name="Ceramic Ash Tray" store="Kensington Goods" price="24.99" discount="-15%" onTap={() => onNav(6)}/>
            <ProductCard name="Glass Ash Tray" store="Queen West Living" price="18.00" onTap={() => onNav(6)}/>
            <ProductCard name="Brass Ash Tray" store="Junction Home" price="32.00" variant="Antique" onTap={() => onNav(6)}/>
            <ProductCard name="Wooden Ash Tray" store="Parkdale" price="22.50" variant="Walnut" onTap={() => onNav(6)}/>
          </div>
        </div>
      )}
    </div>
  );
};
const ItemDetail = ({ onBack, onAdd, onChat }) => (
  <div style={{ flex: 1, ...noS, overflowY: "auto", background: 'linear-gradient(180deg, #E8E6E3 0%, #DEDAD6 50%, #E2DFDB 100%)' }}>
    <div style={{ height: 260, background: "linear-gradient(155deg, #E3E0DC 0%, #D9D5D0 100%)", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 80, height: 80, borderRadius: 22, background: "rgba(138,154,186,0.12)" }}/>
      <G2 onClick={onBack} r={50} style={{ position: "absolute", top: 8, left: 12, width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill={C.text}><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
      </G2>
      <G2 r={50} style={{ position: "absolute", top: 8, right: 12, width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.text} strokeWidth="2.5"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
      </G2>
      <div style={{ position: "absolute", bottom: 14, display: "flex", gap: 5 }}>
        {[0,1,2].map(i => <div key={i} style={{ width: i===0?18:6, height: 6, borderRadius: 3, background: i===0 ? C.accent : "rgba(0,0,0,0.1)" }}/>)}
      </div>
    </div>
    <div style={{ padding: "0 16px 20px", marginTop: -16 }}>
      <G3 r={22} style={{ padding: 16, marginBottom: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div><div style={{ fontSize: 20, fontWeight: 700, color: C.text }}>Ceramic ash tray</div><div style={{ fontSize: 13, color: C.accent, fontWeight: 600, marginTop: 2 }}>Kensington Goods</div></div>
          <div style={{ textAlign: "right" }}><div style={{ fontSize: 22, fontWeight: 700, color: C.text }}>$24.99</div><div style={{ fontSize: 12, color: C.highlight, fontWeight: 600 }}>15% off</div></div>
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
          <G r={10} style={{ padding: "4px 10px", fontSize: 11, fontWeight: 600, color: C.confirm, background: 'rgba(75,105,72,0.08)' }}>Likely available</G>
          <G r={10} style={{ padding: "4px 10px", fontSize: 11, fontWeight: 500, color: C.muted }}>Same-day delivery</G>
        </div>
      </G3>
      <G2 onClick={onChat} r={18} style={{ padding: "12px 14px", marginBottom: 10, display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: `${C.accent}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill={C.accent}><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-3 12H7v-2h10v2zm0-3H7V9h10v2zm0-3H7V6h10v2z"/></svg>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>Message store</div>
          <div style={{ fontSize: 11, color: C.muted }}>Ask about unlisted items, sizes, availability</div>
        </div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill={C.muted} opacity="0.4"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
      </G2>
      <G2 r={18} style={{ padding: 14, marginBottom: 10 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 8 }}>Variants</div>
        <div style={{ display: "flex", gap: 8 }}>
          {["Matte black","Terracotta","Sage green"].map((v,i) => (
            <div key={i} style={{ padding: "8px 14px", borderRadius: 12, ...(i===0 ? { background: C.text, color: C.white } : g1), color: i===0 ? C.white : C.text, fontSize: 12, fontWeight: 500 }}>{v}</div>
          ))}
        </div>
      </G2>
      <G2 r={18} style={{ padding: 14, marginBottom: 10 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 4 }}>About</div>
        <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.6 }}>Handcrafted ceramic ash tray with minimalist design. Each piece is unique. Made locally in Toronto.</div>
      </G2>
      <G r={16} style={{ padding: 12, marginBottom: 14, background: 'rgba(75,105,72,0.06)', border: '1px solid rgba(75,105,72,0.15)' }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill={C.confirm} style={{ flexShrink: 0 }}><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg>
          <span style={{ fontSize: 12, color: C.confirm, fontWeight: 500 }}>You won't be charged until the store confirms.</span>
        </div>
      </G>
      <Btn onClick={onAdd}>Add to cart — $24.99</Btn>
    </div>
  </div>
);
const CartScreen = ({ onNav }) => (
  <div style={{ flex: 1, ...noS, overflowY: "auto", background: 'linear-gradient(180deg, #E8E6E3 0%, #DEDAD6 50%, #E2DFDB 100%)' }}>
    <div style={{ padding: "10px 20px 8px" }}>
      <div style={{ fontSize: 22, fontWeight: 700, color: C.text }}>Cart</div>
      <div style={{ fontSize: 12, color: C.muted }}>2 stores · 3 items</div>
    </div>
    {[{ store: "Kensington Goods", items: [{ n: "Ceramic Ash Tray", p: "24.99" },{ n: "Soy Candle Set", p: "19.50" }] },{ store: "Queen West Living", items: [{ n: "Linen Throw Pillow", p: "38.00" }] }].map((gr, gi) => (
      <div key={gi} style={{ margin: "0 16px 10px" }}>
        <G3 r={22}>
          <div style={{ padding: "10px 14px", borderBottom: "1px solid rgba(0,0,0,0.06)", display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(210,206,200,0.45)" }}/>
            <span style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{gr.store}</span>
          </div>
          {gr.items.map((it, ii) => (
            <div key={ii} style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 10, borderBottom: ii < gr.items.length - 1 ? "1px solid rgba(0,0,0,0.06)" : "none" }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(210,206,200,0.4)", flexShrink: 0 }}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{it.n}</div>
                <div style={{ fontSize: 11, color: C.muted }}>Awaiting confirmation</div>
              </div>
              <G2 r={10} style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 10px" }}>
                <span style={{ cursor: "pointer", color: C.muted, fontSize: 15 }}>−</span>
                <span style={{ fontSize: 13, fontWeight: 600, minWidth: 12, textAlign: "center" }}>1</span>
                <span style={{ cursor: "pointer", color: C.muted, fontSize: 15 }}>+</span>
              </G2>
              <span style={{ fontSize: 14, fontWeight: 600, minWidth: 46, textAlign: "right" }}>${it.p}</span>
            </div>
          ))}
        </G3>
      </div>
    ))}
    <div style={{ margin: "0 16px 12px" }}>
      <G3 r={22} style={{ padding: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}><span style={{ fontSize: 13, color: C.muted }}>Subtotal</span><span style={{ fontSize: 13, fontWeight: 600 }}>$82.49</span></div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}><span style={{ fontSize: 13, color: C.muted }}>Delivery</span><span style={{ fontSize: 13, fontWeight: 600 }}>$5.99</span></div>
        <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 8, borderTop: "1px solid rgba(0,0,0,0.06)" }}><span style={{ fontSize: 17, fontWeight: 700 }}>Total</span><span style={{ fontSize: 17, fontWeight: 700 }}>$88.48</span></div>
      </G3>
    </div>
    <div style={{ padding: "0 16px 90px" }}><Btn onClick={() => onNav(8)}>Proceed to checkout</Btn></div>
  </div>
);
const CheckoutScreen = ({ onBack }) => (
  <div style={{ flex: 1, ...noS, overflowY: "auto", background: 'linear-gradient(180deg, #E8E6E3 0%, #DEDAD6 50%, #E2DFDB 100%)' }}>
    <div style={{ padding: "10px 16px", display: "flex", alignItems: "center", gap: 12 }}>
      <G2 onClick={onBack} r={50} style={{ width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill={C.text}><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
      </G2>
      <span style={{ fontSize: 20, fontWeight: 700, color: C.text }}>Checkout</span>
    </div>
    {[
      { t: "Delivery address", c: <div style={{ display: "flex", alignItems: "center", gap: 10 }}><svg width="18" height="18" viewBox="0 0 24 24" fill={C.accent}><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/></svg><div><div style={{ fontSize: 13, color: C.text }}>123 Queen St W</div><div style={{ fontSize: 11, color: C.muted }}>Apt 4B</div></div><span style={{ marginLeft: "auto", fontSize: 12, color: C.accent, fontWeight: 600 }}>Change</span></div> },
      { t: "Payment", c: <div style={{ display: "flex", alignItems: "center", gap: 10 }}><div style={{ width: 36, height: 24, borderRadius: 6, background: C.text, display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ color: C.white, fontSize: 8, fontWeight: 800 }}>VISA</span></div><div><div style={{ fontSize: 13, color: C.text }}>•••• 4242</div><div style={{ fontSize: 11, color: C.muted }}>Exp 12/27</div></div><span style={{ marginLeft: "auto", fontSize: 12, color: C.accent, fontWeight: 600 }}>Change</span></div> },
      { t: "Delivery time", c: <div style={{ display: "flex", gap: 8 }}>{["ASAP","1–2 hrs","Schedule"].map((t,i) => <div key={i} style={{ flex: 1, padding: "10px 0", borderRadius: 12, ...(i===0 ? { background: `linear-gradient(135deg, ${C.accent}, #6E7E9E)`, color: C.white, boxShadow: "0 2px 10px rgba(138,154,186,0.3)" } : g2), color: i===0 ? C.white : C.text, fontSize: 12, fontWeight: 500, textAlign: "center" }}>{t}</div>)}</div> },
    ].map((s, i) => (
      <div key={i} style={{ margin: "0 16px 10px" }}><G3 r={22} style={{ padding: 14 }}><div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 8 }}>{s.t}</div>{s.c}</G3></div>
    ))}
    <div style={{ margin: "0 16px 10px" }}>
      <G3 r={22} style={{ padding: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}><span style={{ fontSize: 13, color: C.muted }}>Subtotal</span><span style={{ fontSize: 13, fontWeight: 600 }}>$82.49</span></div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}><span style={{ fontSize: 13, color: C.muted }}>Delivery</span><span style={{ fontSize: 13, fontWeight: 600 }}>$5.99</span></div>
        <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 8, borderTop: "1px solid rgba(0,0,0,0.06)" }}><span style={{ fontSize: 17, fontWeight: 700 }}>Total</span><span style={{ fontSize: 17, fontWeight: 700 }}>$88.48</span></div>
      </G3>
    </div>
    <div style={{ margin: "0 16px 8px" }}>
      <G r={16} style={{ padding: 12, background: 'rgba(75,105,72,0.06)', border: '1px solid rgba(75,105,72,0.15)' }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill={C.confirm} style={{ flexShrink: 0 }}><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg>
          <span style={{ fontSize: 12, color: C.confirm, fontWeight: 500 }}>Card authorized only. Charged after store confirms.</span>
        </div>
      </G>
    </div>
    <div style={{ padding: "4px 16px 24px" }}><Btn>Submit request — $88.48</Btn></div>
  </div>
);
const TrackingScreen = ({ onBack }) => (
  <div style={{ flex: 1, ...noS, overflowY: "auto", background: 'linear-gradient(180deg, #E8E6E3 0%, #DEDAD6 50%, #E2DFDB 100%)' }}>
    <div style={{ padding: "10px 16px", display: "flex", alignItems: "center", gap: 12 }}>
      <G2 onClick={onBack} r={50} style={{ width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="18" height="18" viewBox="0 0 24 24" fill={C.text}><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg></G2>
      <span style={{ fontSize: 20, fontWeight: 700, color: C.text }}>Order #BZ-2847</span>
    </div>
    <div style={{ margin: "0 16px 12px" }}>
      <G3 r={22} style={{ padding: 16 }}>
        <div style={{ height: 130, background: "linear-gradient(145deg, #E0DDD9 0%, #D6D3CE 100%)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}><span style={{ fontSize: 12, color: C.muted }}>Live map tracking</span></div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div><div style={{ fontSize: 16, fontWeight: 600, color: C.text }}>Arriving ~18 min</div><div style={{ fontSize: 12, color: C.muted }}>Driver on the way</div></div>
          <G r={10} style={{ padding: "5px 12px", fontSize: 12, fontWeight: 600, color: C.confirm, background: 'rgba(75,105,72,0.08)' }}>In transit</G>
        </div>
      </G3>
    </div>
    <div style={{ margin: "0 16px" }}>
      <G3 r={22} style={{ padding: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 12 }}>Status</div>
        {[{l:"Request placed",t:"2:14 PM",d:1},{l:"Store confirmed",t:"2:18 PM",d:1},{l:"Payment captured",t:"2:18 PM",d:1},{l:"Picked up",t:"2:32 PM",d:1},{l:"Delivered",t:"",d:0}].map((s,i) => (
          <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: s.d ? C.confirm : "rgba(210,206,200,0.6)", border: `2px solid ${s.d ? C.confirm : "rgba(200,197,192,0.5)"}` }}/>
              {i<4 && <div style={{ width: 2, height: 22, background: s.d ? `${C.confirm}60` : "rgba(210,206,200,0.5)" }}/>}
            </div>
            <div style={{ paddingBottom: i<4?8:0 }}><div style={{ fontSize: 13, fontWeight: s.d?500:400, color: s.d?C.text:C.muted }}>{s.l}</div>{s.t&&<div style={{ fontSize: 11, color: C.muted }}>{s.t}</div>}</div>
          </div>
        ))}
      </G3>
    </div>
  </div>
);
const ProfileScreen = ({ onNav }) => (
  <div style={{ flex: 1, ...noS, overflowY: "auto", background: 'linear-gradient(180deg, #E8E6E3 0%, #DEDAD6 50%, #E2DFDB 100%)' }}>
    <div style={{ padding: "14px 20px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 56, height: 56, borderRadius: "50%", background: `linear-gradient(140deg, ${C.accent}, #6E7E9E)`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 18px rgba(138,154,186,0.35)" }}><span style={{ fontSize: 22, fontWeight: 700, color: C.white }}>A</span></div>
        <div><div style={{ fontSize: 20, fontWeight: 700, color: C.text }}>Alisa Allawy</div><div style={{ fontSize: 13, color: C.muted }}>alisa@email.com</div></div>
      </div>
    </div>
    <div style={{ padding: "0 16px 4px", fontSize: 11, fontWeight: 600, color: C.muted, textTransform: "uppercase", letterSpacing: 0.6 }}>Active orders</div>
    <div style={{ padding: "4px 16px 14px" }}>
      <G3 r={22} onClick={() => onNav(9)} style={{ padding: 14, cursor: "pointer" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: C.text }}>Order #BZ-2847</span>
          <G r={8} style={{ padding: "3px 10px", fontSize: 11, fontWeight: 600, color: C.confirm, background: 'rgba(75,105,72,0.08)' }}>In transit</G>
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
          {["Ceramic Ash Tray","Soy Candle Set"].map((it,i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: "rgba(210,206,200,0.45)" }}/>
              <span style={{ fontSize: 11, color: C.text, fontWeight: 500 }}>{it}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 12, color: C.muted }}>Kensington Goods</span>
          <div style={{ display: "flex", alignItems: "center", gap: 3 }}><span style={{ fontSize: 12, color: C.accent, fontWeight: 600 }}>Track</span><svg width="12" height="12" viewBox="0 0 24 24" fill={C.accent}><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></div>
        </div>
        <div style={{ marginTop: 10, height: 3, borderRadius: 2, background: "rgba(210,206,200,0.5)" }}><div style={{ width: "75%", height: "100%", borderRadius: 2, background: `linear-gradient(90deg, ${C.confirm}, ${C.confirm}88)` }}/></div>
      </G3>
    </div>
    <div style={{ padding: "0 16px 4px", fontSize: 11, fontWeight: 600, color: C.muted, textTransform: "uppercase", letterSpacing: 0.6 }}>Past orders</div>
    <div style={{ padding: "4px 16px 14px" }}>
      <G3 r={20}>
        {[{id:"#BZ-2846",s:"Queen West Living",d:"Mar 14",st:"Delivered",c:C.confirm},{id:"#BZ-2845",s:"Parkdale",d:"Mar 12",st:"Delivered",c:C.confirm},{id:"#BZ-2844",s:"Junction Home",d:"Mar 10",st:"Cancelled",c:C.decline}].map((o,i) => (
          <div key={i} style={{ padding: "12px 14px", display: "flex", alignItems: "center", gap: 10, borderBottom: i<2 ? "1px solid rgba(0,0,0,0.06)" : "none", cursor: "pointer" }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(210,206,200,0.4)", flexShrink: 0 }}/>
            <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{o.id} · {o.s}</div><div style={{ fontSize: 11, color: C.muted }}>{o.d}</div></div>
            <span style={{ fontSize: 11, fontWeight: 600, color: o.c }}>{o.st}</span>
          </div>
        ))}
      </G3>
    </div>
    {[{ sec: "Preferences", items: [{n:"Saved addresses",s:"2 saved",ic:"📍"},{n:"Payment methods",s:"Visa •••• 4242",ic:"💳"},{n:"Favorites",s:"12 items · 4 stores",ic:"❤️"},{n:"Notifications",s:"Push, email",ic:"🔔"}] },{ sec: "Account", items: [{n:"Personal info",s:"Name, email, phone",ic:"👤"},{n:"Messages",s:"3 conversations",ic:"💬"},{n:"Support",s:"Help center",ic:"📞"}] }].map((gr,gi) => (
      <div key={gi} style={{ padding: "0 16px 14px" }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: C.muted, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 6 }}>{gr.sec}</div>
        <G3 r={20}>
          {gr.items.map((it,ii) => (
            <div key={ii} onClick={it.n === "Messages" ? () => onNav(11) : undefined} style={{ padding: "13px 14px", display: "flex", alignItems: "center", gap: 12, borderBottom: ii < gr.items.length - 1 ? "1px solid rgba(0,0,0,0.06)" : "none", cursor: "pointer" }}>
              <span style={{ fontSize: 18, width: 28, textAlign: "center" }}>{it.ic}</span>
              <div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 500, color: C.text }}>{it.n}</div><div style={{ fontSize: 11, color: C.muted }}>{it.s}</div></div>
              <svg width="14" height="14" viewBox="0 0 24 24" fill={C.muted} opacity="0.4"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
            </div>
          ))}
        </G3>
      </div>
    ))}
    <div style={{ padding: "4px 16px 90px" }}><G3 onClick={() => {}} r={18} style={{ padding: 14, textAlign: "center", fontSize: 14, fontWeight: 600, color: C.decline, cursor: "pointer" }}>Log out</G3></div>
  </div>
);
/* ===== RETAILER - iPad Layout ===== */
const RetailerScreen = () => {
  const [selOrder, setSelOrder] = useState(null);
  const orders = [
    { id: "#BZ-2849", items: ["Ceramic Ash Tray","Soy Candle"], time: "Just now", customer: "Sarah M.", total: "$44.49", s: "new" },
    { id: "#BZ-2848", items: ["Linen Throw Pillow"], time: "3 min ago", customer: "James K.", total: "$38.00", s: "new" },
    { id: "#BZ-2847", items: ["Handmade Mug","Plant Hanger"], time: "12 min", customer: "Alisa A.", total: "$59.50", s: "done" },
    { id: "#BZ-2846", items: ["Vintage Record"], time: "28 min", customer: "Mike T.", total: "$18.00", s: "done" },
  ];
  const sel = selOrder !== null ? orders[selOrder] : null;
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: 'linear-gradient(180deg, #E8E6E3 0%, #DEDAD6 50%, #E2DFDB 100%)', overflow: "hidden" }}>
      <div style={{ ...g3, borderRadius: 0, padding: "10px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(210,206,200,0.5)" }}/>
          <div><div style={{ fontSize: 16, fontWeight: 700, color: C.text }}>Kensington Goods</div><div style={{ fontSize: 11, color: C.muted }}>Retailer Dashboard</div></div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <G r={10} style={{ padding: "5px 12px", fontSize: 11, fontWeight: 600, color: C.confirm, background: 'rgba(75,105,72,0.08)' }}>Store open</G>
          <G2 r={50} style={{ width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill={C.muted}><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.49.49 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1115.6 12 3.611 3.611 0 0112 15.6z"/></svg>
          </G2>
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        <div style={{ width: 60, ...g3, borderRadius: 0, borderRight: "1px solid rgba(0,0,0,0.06)", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 16, gap: 8 }}>
          {[
            { icon: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z", label: "Orders", active: true },
            { icon: "M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z", label: "Catalog" },
            { icon: "M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-3 12H7v-2h10v2zm0-3H7V9h10v2zm0-3H7V6h10v2z", label: "Chats" },
            { icon: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z", label: "Stats" },
          ].map((nav, ni) => (
            <div key={ni} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "8px 4px", borderRadius: 12, ...(nav.active ? g1 : {}), background: nav.active ? "rgba(221,224,232,0.3)" : "transparent", cursor: "pointer", width: 48 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill={nav.active ? C.accent : C.muted} opacity={nav.active ? 1 : 0.5}><path d={nav.icon}/></svg>
              <span style={{ fontSize: 8, fontWeight: nav.active ? 600 : 400, color: nav.active ? C.accent : C.muted }}>{nav.label}</span>
            </div>
          ))}
        </div>
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          <div style={{ width: "50%", borderRight: "1px solid rgba(0,0,0,0.06)", ...noS, overflowY: "auto", padding: "12px" }}>
            <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
              {[{n:"Pending",v:"2",c:C.highlight},{n:"Today",v:"12",c:C.accent},{n:"Rev",v:"$342",c:C.confirm}].map((s,i) => (
                <G2 key={i} r={14} style={{ flex: 1, padding: "10px 8px" }}>
                  <div style={{ fontSize: 9, color: C.muted, marginBottom: 2 }}>{s.n}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: s.c }}>{s.v}</div>
                </G2>
              ))}
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 8 }}>Orders</div>
            {orders.map((o, i) => (
              <G2 key={i} onClick={() => setSelOrder(i)} r={16} style={{ padding: "10px 12px", marginBottom: 6, border: selOrder === i ? `1.5px solid ${C.accent}` : g2.border, background: selOrder === i ? "rgba(221,224,232,0.45)" : g2.background }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{o.id}</span>
                  <span style={{ fontSize: 10, color: C.muted }}>{o.time}</span>
                </div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>{o.customer} · {o.items.length} item{o.items.length > 1 ? "s" : ""}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{o.total}</span>
                  {o.s === "new" ? <span style={{ fontSize: 10, fontWeight: 600, color: C.highlight }}>Pending</span> : <span style={{ fontSize: 10, fontWeight: 600, color: C.confirm }}>Confirmed</span>}
                </div>
              </G2>
            ))}
          </div>
          <div style={{ width: "50%", ...noS, overflowY: "auto", padding: 12 }}>
            {sel ? (
              <>
                <G3 r={18} style={{ padding: 14, marginBottom: 10 }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 4 }}>{sel.id}</div>
                  <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>{sel.customer} · {sel.time}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 6 }}>Items</div>
                  {sel.items.map((it, ii) => (
                    <div key={ii} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: ii < sel.items.length - 1 ? "1px solid rgba(0,0,0,0.06)" : "none" }}>
                      <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(210,206,200,0.45)" }}/>
                      <span style={{ fontSize: 13, color: C.text }}>{it}</span>
                    </div>
                  ))}
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, paddingTop: 8, borderTop: "1px solid rgba(0,0,0,0.06)" }}>
                    <span style={{ fontSize: 14, fontWeight: 700 }}>Total</span>
                    <span style={{ fontSize: 14, fontWeight: 700 }}>{sel.total}</span>
                  </div>
                </G3>
                {sel.s === "new" ? (
                  <div style={{ display: "flex", gap: 8 }}>
                    <button style={{ flex: 1, padding: 12, background: `linear-gradient(135deg, ${C.confirm}, #3A5A3A)`, color: C.white, border: "none", borderRadius: 14, fontSize: 13, fontWeight: 600, cursor: "pointer", boxShadow: "0 3px 12px rgba(75,105,72,0.3)" }}>Accept</button>
                    <G2 onClick={() => {}} r={14} style={{ flex: 1, padding: 12, textAlign: "center", fontSize: 13, fontWeight: 600, color: C.decline, cursor: "pointer" }}>Decline</G2>
                  </div>
                ) : (
                  <G r={14} style={{ padding: 12, textAlign: "center", fontSize: 13, fontWeight: 500, color: C.confirm }}>Confirmed — awaiting pickup</G>
                )}
              </>
            ) : (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: C.muted, fontSize: 13 }}>Select an order to view details</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
/* ====== MAIN APP ====== */
export default function App() {
  const [s, setS] = useState(0);
  const [chatStore, setChatStore] = useState("Kensington Goods");
  const isRetailer = s === 13;
  const showNav = ![0, 1, 2, 6, 8, 9, 12, 13].includes(s);
  const openChat = (store) => {
    setChatStore(store);
    setS(12);
  };
  return (
    <div style={{ minHeight: "100vh", background: "#D8D7D4", display: "flex", flexDirection: "column", alignItems: "center", padding: "16px 8px", fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", system-ui, sans-serif', WebkitFontSmoothing: "antialiased" }}>
      <style>{noScrollCSS}</style>
      <div style={{ display: "flex", gap: 4, flexWrap: "wrap", justifyContent: "center", marginBottom: 14, maxWidth: 760 }}>
        {screens.map((sc, i) => (
          <button key={i} onClick={() => setS(i)} style={{ padding: "5px 11px", borderRadius: 10, background: s===i ? C.text : "rgba(255,255,255,0.75)", color: s===i ? C.white : C.text, border: "none", fontSize: 11, fontWeight: s===i?600:400, cursor: "pointer", whiteSpace: "nowrap", backdropFilter: "blur(12px)", boxShadow: s===i ? "none" : "0 1px 4px rgba(0,0,0,0.05)" }}>{sc}</button>
        ))}
      </div>
      {isRetailer ? (
        <div style={{ width: 680, height: 520, background: 'linear-gradient(180deg, #E8E6E3 0%, #DEDAD6 50%, #E2DFDB 100%)', borderRadius: 24, overflow: "hidden", boxShadow: "0 30px 100px rgba(0,0,0,0.18), inset 0 0 0 0.5px rgba(255,255,255,0.15)", display: "flex", flexDirection: "column", border: "6px solid #1C1D1F" }}>
          <StatusBar/>
          <RetailerScreen/>
        </div>
      ) : (
        <div style={{ width: 375, height: 812, background: 'linear-gradient(180deg, #E8E6E3 0%, #DEDAD6 50%, #E2DFDB 100%)', borderRadius: 48, overflow: "hidden", boxShadow: "0 30px 100px rgba(0,0,0,0.2), inset 0 0 0 0.5px rgba(255,255,255,0.15)", display: "flex", flexDirection: "column", border: "8px solid #1C1D1F", position: "relative" }}>
          <StatusBar/>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            {s===0 && <SplashScreen onFinish={() => setS(1)}/>}
            {s===1 && <SignInScreen onSignIn={() => setS(3)} onGoSignUp={() => setS(2)}/>}
            {s===2 && <SignUpScreen onSignUp={() => setS(3)} onGoSignIn={() => setS(1)}/>}
            {s===3 && <HomeScreen onNav={setS}/>}
            {s===4 && <AIResultsScreen onNav={setS}/>}
            {s===5 && <BrowseScreen onNav={setS}/>}
            {s===6 && <ItemDetail onBack={() => setS(4)} onAdd={() => setS(7)} onChat={() => openChat("Kensington Goods")}/>}
            {s===7 && <CartScreen onNav={setS}/>}
            {s===8 && <CheckoutScreen onBack={() => setS(7)}/>}
            {s===9 && <TrackingScreen onBack={() => setS(3)}/>}
            {s===10 && <ProfileScreen onNav={setS}/>}
            {s===11 && <MessagesScreen onNav={setS} onOpenChat={openChat}/>}
            {s===12 && <ChatScreen store={chatStore} onBack={() => setS(11)}/>}
          </div>
          {showNav && <FloatingNav active={s} onNav={setS}/>}
        </div>
      )}
      <div style={{ marginTop: 12, fontSize: 11, color: C.muted }}>Bazaarly — High-fidelity wireframes</div>
    </div>
  );
}
