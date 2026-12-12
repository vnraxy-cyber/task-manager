import { useState, type FormEvent } from 'react';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Sparkles } from 'lucide-react';

type Props = { onLogin: () => void };
export default function LoginPage({onLogin}:Props) {
  const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[showPassword,setShowPassword]=useState(false);
  const submit=(event:FormEvent)=>{event.preventDefault();if(email.trim()&&password.trim())onLogin()};
  return <main className="login-screen">
    <section className="login-art">
      <div className="login-brand"><span className="login-brand-mark">N</span><span>northstar</span></div>
      <div className="login-copy"><span className="login-kicker"><Sparkles size={13}/> A CALMER WAY TO GET THINGS DONE</span><h1>Make space<br/>for your <i>best work.</i></h1><p>Bring your plans, priorities, and little wins together in one place.</p></div>
      <div className="login-preview"><div className="preview-top"><span><i/> TODAY’S FOCUS</span><b>02 / 05</b></div><div className="preview-task"><span className="preview-check">✓</span><span>Shape the first draft<small>Website redesign</small></span><b>09:30</b></div><div className="preview-task muted-preview"><span className="preview-circle"/><span>Share ideas with the team<small>Marketing launch</small></span><b>11:00</b></div><div className="preview-progress"><i/></div><div className="preview-note">A little progress adds up <span>✦</span></div></div>
      <div className="login-orb orb-one"/><div className="login-orb orb-two"/><div className="login-art-bottom"><span>PLAN WITH INTENTION</span><span>01 — 03</span></div>
    </section>
    <section className="login-side"><div className="login-side-glow"/><div className="login-form-wrap"><div className="login-mobile-brand"><span className="login-brand-mark">N</span> northstar</div><div className="login-heading"><span>WELCOME BACK</span><h2>Good to see<br/>you again.</h2><p>Sign in and pick up where your ideas left off.</p></div><form className="login-form" onSubmit={submit}><label htmlFor="login-email">Email address</label><input id="login-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={event=>setEmail(event.target.value)} required/><label htmlFor="login-password">Password <button type="button" className="forgot-link">Forgot password?</button></label><div className="password-field"><LockKeyhole size={16}/><input id="login-password" type={showPassword?'text':'password'} autoComplete="current-password" placeholder="Enter your password" value={password} onChange={event=>setPassword(event.target.value)} required/><button type="button" aria-label={showPassword?'Hide password':'Show password'} onClick={()=>setShowPassword(!showPassword)}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div><button className="login-submit" type="submit">Sign in <ArrowRight size={17}/></button></form><div className="login-divider"><span/>OR<span/></div><button className="demo-login" onClick={onLogin}><span className="demo-avatar">AM</span><span>Continue as Alex Morgan<small>Quick demo access</small></span><ArrowRight size={16}/></button><p className="signup-note">New to Northstar? <button>Create an account</button></p><div className="login-privacy">Your workspace is private and yours alone.</div></div></section>
  </main>;
}
