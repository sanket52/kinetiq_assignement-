import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
function Button({to='/contact',children,light=false}) { return <Link className={`button ${light?'button-light':''}`} to={to}>{children}<ArrowUpRight size={17}/></Link> }
export { Button };
