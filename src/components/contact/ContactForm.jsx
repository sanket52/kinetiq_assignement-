import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import { validateContactForm } from '../../utils/validation.js';

const emptyForm = { name:'', email:'', phone:'', message:'' };

export default function ContactForm() {
  const [form,setForm]=useState(emptyForm), [errors,setErrors]=useState({}), [sending,setSending]=useState(false), [done,setDone]=useState(false);
  const update=(key,value)=>{setForm(current=>({...current,[key]:value}));setErrors(current=>({...current,[key]:''}));};
  const field=(key,label,type='text',placeholder='')=><label className={`form-field ${errors[key]?'field-error':''}`}><span>{label} <b>*</b></span><input type={type} value={form[key]} placeholder={placeholder} aria-invalid={!!errors[key]} onChange={event=>update(key,event.target.value)}/>{errors[key]&&<small role="alert">{errors[key]}</small>}</label>;
  const submit=(event)=>{event.preventDefault();const next=validateContactForm(form);setErrors(next);if(Object.keys(next).length)return;setSending(true);setTimeout(()=>{setSending(false);setDone(true);},650);};
  return <div className="form-card"><div className="form-card-head"><div><span className="form-kicker">YOUR FIRST STEP</span><h3>Tell us how we can help.</h3></div><span className="form-spark">✳</span></div>{done?<div className="form-success" role="status"><span><Check size={23}/></span><h3>Thanks for reaching out.</h3><p>Your message has been noted in this demo. Connect a form service to receive enquiries in your inbox.</p><button className="reset-form" onClick={()=>{setDone(false);setForm(emptyForm);}}>Send another message <ArrowRight size={15}/></button></div>:<form onSubmit={submit} noValidate>{field('name','Full name','text','Your name')}{field('email','Email address','email','you@example.com')}{field('phone','Phone number','tel','+91 00000 00000')}<label className={`form-field form-message ${errors.message?'field-error':''}`}><span>How can we help? <b>*</b></span><textarea value={form.message} placeholder="A little about what brings you here…" aria-invalid={!!errors.message} onChange={event=>update('message',event.target.value)}/>{errors.message&&<small role="alert">{errors.message}</small>}</label><button className="button form-submit" type="submit" disabled={sending}>{sending?'Sending…':'Send your message'}{sending?<span className="spinner"/>:<ArrowUpRight size={17}/>}</button><p className="form-privacy"><ShieldCheck size={14}/> Your details stay private and are only used to reply.</p></form>}</div>;
}
