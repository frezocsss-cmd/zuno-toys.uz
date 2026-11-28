import { Link } from 'react-router-dom';
import logo from '../assets/zuno-toys-logo.png';

export default function Logo({ className = '', imageClassName = '' }) {
  return (
    <Link
      to="/#home"
      className={`group inline-flex shrink-0 items-center rounded-2xl focus-visible:ring-offset-0 ${className}`}
      aria-label="ZUNO TOYS — bosh sahifaga qaytish"
    >
      <img
        src={logo}
        alt="ZUNO TOYS logotipi"
        width="1200"
        height="1200"
        className={`transition-transform duration-500 group-hover:scale-105 ${imageClassName}`}
      />
    </Link>
  );
}
