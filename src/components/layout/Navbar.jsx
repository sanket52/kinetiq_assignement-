import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Activity, Menu, X } from 'lucide-react';
import { Button } from '../common/Button.jsx';
export default function Navbar() {
 const [open,setOpen]=useState(false);
 return <header className="header"><div className="nav-wrap"><Link className="brand" to="/" onClick={()=>setOpen(false)} aria-label="KINETIQ home"><span className="brand-mark"><Activity size={19}/></span><span>KINETIQ<small>PHYSIO + MOVEMENT</small></span></Link><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?'Close menu':'Open menu'}>{open?<X/>:<Menu/>}</button><nav className={open?'nav nav-open':'nav'}><NavLink to="/" end onClick={()=>setOpen(false)}>Home</NavLink><NavLink to="/about" onClick={()=>setOpen(false)}>About us</NavLink><NavLink to="/contact" onClick={()=>setOpen(false)}>Contact</NavLink><Button>Book a session</Button></nav></div></header>
}
