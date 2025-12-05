import { Hamburger } from 'lucide-react';
import Image from "next/image";
import Link from "next/link";

const Nav = () => {
  return (
    <nav className="h-27 items-center justify-between px-20 md:flex">
      <Link href={"/"}>
        <div className="relative h-10 w-68 hover:scale-102 transition-all duration-150">
          <Image src={"/Logo.png"} alt="brand logo" fill></Image>
        </div>
      </Link>
      <div className="flex gap-4">
        <button className="group text-fff relative z-30 box-border flex h-10 w-[131px] cursor-pointer items-center justify-center overflow-visible text-center font-sans text-[14px] font-normal uppercase transition-all duration-150 before:absolute before:top-0 before:left-0 before:-z-9 before:h-[19.20px] before:w-[131px] before:transform-[perspective(7px)_rotateX(4deg)] before:border before:border-b-0 before:border-white/10 before:content-[''] after:absolute after:bottom-0 after:left-0 after:-z-9 after:h-[19.20px] after:w-[131px] after:transform-[perspective(7px)_rotateX(-4deg)] after:border after:border-t-0 after:border-white/10 after:content-[''] hover:scale-105 hover:before:bg-neutral-800/10 hover:after:bg-neutral-800/10">
          Sign In
          <div className="absolute bottom-0 hidden h-0.5 w-3/4 bg-sky-800/50 blur-sm group-hover:block"></div>
        </button>
        <button className="relative cursor-pointer hover:scale-105 transition-all duration-150 bg-[url('/purple_btn_bg.svg')] w-20 h-10 bg-contain bg-no-repeat bg-center"><Image src={"/list.svg"} alt='icons' fill className='scale-[0.35]'></Image></button>
      </div>
    </nav>
  );
};

export default Nav;
