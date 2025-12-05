import Image from "next/image";
import Nav from "./components/layout/Nav";

export default function Home() {
  return (
    <main className="bg-background min-h-screen">
      <header>
        <Nav />
        <div className="relative h-173 w-screen overflow-x-clip">
          <Image
            src={"/home/Hero2.svg"}
            alt="hero image"
            fill
            style={{ objectFit: "cover" }}
          />
          <div className="absolute top-35 -left-1/20 h-16 w-175 rounded-full bg-[#227C6C] mix-blend-color-dodge blur-3xl"></div>
          <div className="absolute left-2/5 h-77 w-77 rounded-full bg-[#832F1C] mix-blend-color-dodge blur-3xl"></div>
          <div className="absolute left-3/5 h-77 w-77 rounded-full bg-[#163293] mix-blend-color-dodge blur-3xl"></div>
          <div className="absolute left-15/20 h-77 w-77 rounded-full bg-[#187121] mix-blend-color-dodge blur-3xl"></div>
          <div className="absolute -right-1/7 h-77 w-77 rounded-full bg-[#6C2FA9] mix-blend-color-dodge blur-3xl"></div>

          {/* another set to amplify the effect */}
          <div className="opacity-50 mix-blend-color-dodge">
            <div className="absolute top-35 -left-1/20 h-16 w-175 rounded-full bg-[#227C6C] mix-blend-color-dodge blur-3xl"></div>
            <div className="absolute left-2/5 h-77 w-77 rounded-full bg-[#832F1C] mix-blend-color-dodge blur-3xl"></div>
            <div className="absolute left-3/5 h-77 w-77 rounded-full bg-[#163293] mix-blend-color-dodge blur-3xl"></div>
            <div className="absolute left-15/20 h-77 w-77 rounded-full bg-[#187121] mix-blend-color-dodge blur-3xl"></div>
            <div className="absolute -right-1/7 h-77 w-77 rounded-full bg-[#6C2FA9] mix-blend-color-dodge blur-3xl"></div>
          </div>
        </div>
      </header>
      <section></section>
      <section></section>
      <section></section>
      <section></section>
    </main>
  );
}
