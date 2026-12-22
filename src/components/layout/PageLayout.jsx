import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import ScrollToTop from '../common/ScrollToTop.jsx';
export default function PageLayout({children}) { return <><ScrollToTop/><Navbar/><main>{children}</main><Footer/></>; }
