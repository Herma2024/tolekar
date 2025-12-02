'use client'
import Image from "next/image";
import Logo from "./Logo";
import { MapPin, Mail, Phone } from "lucide-react";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Poppins } from "next/font/google";

const Footer = () => {
  return (
    <>
    <div className="bg-white-500 max-w-6xl mx-auto p-6 flex items-center justify-between">
        <Logo />
        <div className="hidden md:flex items-center gap-3 text-sm ">
    
            <div className="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white"/>
            </div>
            <div className='flex flex-col'>
                <span className="text-slate-600 ">Adress</span>
                <span className="text-black/90 font-semibold gap-2">Oxford Ave. Cary, NC 27511</span>
            </div>

        </div>
      

      <div className="hidden md:flex items-center gap-3 text-sm ">
          <div className="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center">
             <Mail className="w-6 h-6 text-white"/>
         </div>
         <div className='flex flex-col'>
            <span className="text-slate-600 ">Email</span>
            <span className="text-black/90 font-semibold gap-2">hermans@yahoo.com</span>
         </div>

      </div>

      <div className="hidden md:flex items-center gap-3 text-sm ">
          <div className="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center">
             <Phone className="w-6 h-6 text-white"/>
         </div>
         <div className='flex flex-col'>
            <span className="text-slate-600 ">Phone</span>
            <span className="text-black/90 font-semibold gap-2">+243 829443004</span>
         </div>

      </div>

    </div>
     <div className="max-w-6xl mx-auto p-6 flex items-center justify-between">
            <div className="hidden md:flex items-center gap-2 ">
             
               <div className='flex flex-col mb-6 max-w-sm text-lg font-bold '>
                   <h3 className="">Faucibus faucibus</h3>
                   <p className="text-sm">pellentesque dictum turpis.</p>
                   <p className="text-sm">Id pellentesque turpis.</p>
                   <p className="text-sm">massa a id iaculis lorem tur....</p>
                   <div className="flex space-x-2">
                        <a href="Facebook" className="p-2 mt-4 bg-black/90 rounded-full border border-black/90 hover:bg-white transition-colors cursor-pointer">
                    <Facebook className="w-3 h-3 text-white hover:text-red-500"/>
                    </a>
                        <a href="Instagram" className="p-2 mt-4 bg-black/90 rounded-full border border-black/90 hover:bg-white transition-colors cursor-pointer">
                    <Instagram className="w-3 h-3 text-white hover:text-red-500"/>
                    </a>
                        <a href="Twitter" className="p-2 mt-4 bg-black/90 rounded-full border border-black/90 hover:bg-white transition-colors cursor-pointer">
                    <Twitter className="w-3 h-3 text-white hover:text-red-500"/>
                    </a>
                        <a href="Youtube" className="p-2 mt-4 bg-black/90 rounded-full border border-black/90 hover:bg-white transition-colors cursor-pointer">
                    <Youtube className="w-3 h-3 text-white hover:text-red-500"/>
                    </a>
                </div>
      
                
            </div>
            

        </div>
         <div className="hidden md:flex items-center gap-3 text-sm ">
             
            <div className='flex flex-col mb-6 max-w-sm'>
                <h3 className="text-xl font-bold mb-2">Useful Links</h3>
                <nav className="text-sm">
                    <ul>
                      <li>About Us</li>
                       <li>Contact Us</li>
                        <li>Gallery</li>
                         <li>Blog</li>
                          <li>F.A.Q</li>

                        
                   </ul>
                </nav>
                
            </div>

        </div>
        <div className="hidden md:flex items-center gap-3 text-sm ">
             
            <div className='flex flex-col mb-6 max-w-sm'>
                <h3 className="text-xl font-bold mb-2">Vehicules</h3>
                <nav className="text-sm">
                    <ul>
                      <li>Sedan</li>
                       <li>Cabriolet</li>
                        <li>Pickup</li>
                         <li>Minivan</li>
                          <li>SUV</li>

                        
                   </ul>
                </nav>
                
            </div>

        </div>
      

     

                 
            <div className='flex flex-col justify-center text-center mb-6 max-w-sm'>
                <h3 className="text-xl font-bold mb-5">Download App</h3>
                 <div className="flex flex-col items-center  justify-center md:justify-start gap-4">
                            <Image
                              src="/app-store.svg"
                              width={150}
                              height={50}
                              alt="App Store"
                              className="hover:scale-105 transition w-32 sm:w-36"
                            />
                            <Image
                              src="/play-google.svg"
                              width={150}
                              height={50}
                              alt="Google Play"
                              className="hover:scale-105 transition w-32 sm:w-36"
                            />
                          </div>
            </div>

        
     

    </div>
     <div className="box-3 flex justify-center items-center ">
        <p className="text-sm semibold  m-10 font-Poppins text-gray-600">
         &copy;  Copyright Car Rental 2024. Design by Wisedev
        </p>
      </div>
    </>
  )
}

export default Footer