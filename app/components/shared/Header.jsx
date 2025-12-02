'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from "./Logo";
import contact from "@/app/assets/contact.svg";

const navLinks =[
  {
     name: "Home", href:"/home"
},
{
     name: "Vehicules", href:"/cars"
},
{
     name: "Details", href:"/details"
},
{
     name: "About Us", href:"/about"
},
{
     name: "Contact Us", href:"/contact"
}


]
const Header = () => {
  const pathname = usePathname();
  console.log(pathname);
  return (
   
    <header className="bg-white-500 max-w-6xl mx-auto p-6 flex items-center justify-between">
      <Logo />
     <ul>
      <nav className="md:flex gap-8 text-sm text-slate-700 font-semibold transition-colors cursor-pointer">
        {navLinks.map((link) => {
        const isActive = pathname.startsWith(link.href);
        return (
            <li key={link.name}>
                <Link href={link.href}
                className={isActive ? 'text-red-500' : 'text-slate-700'}
                > 
                {link.name}
                </Link>

            </li>
        )
    }


       )}
      </nav>
      </ul>
      <div className="hidden md:flex items-center gap-3 text-sm ">
         <img src={contact.src} alt='contact'/>
         <div className='flex flex-col'>
            <span className="text-slate-600 ">Need help?</span>
            <span className="text-black/90 font-bold gap-2">+243 829443004</span>
         </div>

      </div>

    </header>
    
  );
};
export default Header;