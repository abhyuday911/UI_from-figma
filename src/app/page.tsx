import Image from "next/image";
import Nav from "./components/layout/Nav";
import { Check, ChevronDown, Info, Upload } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function Home() {
  return (
    <main className="bg-background-custom min-h-screen selection:bg-white/20">
      <header>
        <Nav />
        <div className="relative flex h-screen w-screen flex-col overflow-x-clip">
          <div className="h-27"></div>
          <div className="relative flex-1">
            <Image
              src={"/home/Hero2.svg"}
              alt="hero image"
              fill
              style={{ objectFit: "cover" }}
            />
            <div className="absolute top-35 w-full md:top-4">
              <div className="absolute -left-1/20 h-28 w-40 rounded-full bg-[#227C6C] mix-blend-color-dodge blur-lg md:top-34 md:w-175 md:blur-3xl"></div>
              <div className="absolute right-10/20 h-28 w-26 rounded-full bg-[#832F1C] mix-blend-color-dodge blur-lg md:left-2/5 md:h-77 md:w-77 md:blur-3xl"></div>
              <div className="absolute right-6/20 h-28 w-26 rounded-full bg-[#163293] mix-blend-color-dodge blur-lg md:left-3/5 md:h-77 md:w-77 md:blur-3xl"></div>
              <div className="absolute right-2/20 h-28 w-26 rounded-full bg-[#187121] mix-blend-color-dodge blur-lg md:left-15/20 md:h-77 md:w-77 md:blur-3xl"></div>
              <div className="absolute -right-1/14 h-28 w-26 rounded-full bg-[#6C2FA9] mix-blend-color-dodge blur-lg md:-right-1/7 md:h-77 md:w-77 md:blur-3xl"></div>
            </div>
            {/* another set to amplify the effect */}
            <div className="absolute top-35 w-full opacity-50 mix-blend-color-dodge md:top-4">
              <div className="absolute -left-1/20 h-28 w-40 rounded-full bg-[#227C6C] mix-blend-color-dodge blur-lg md:top-34 md:w-175 md:blur-3xl"></div>
              <div className="absolute right-10/20 h-28 w-26 rounded-full bg-[#832F1C] mix-blend-color-dodge blur-lg md:left-2/5 md:h-77 md:w-77 md:blur-3xl"></div>
              <div className="absolute right-6/20 h-28 w-26 rounded-full bg-[#163293] mix-blend-color-dodge blur-lg md:left-3/5 md:h-77 md:w-77 md:blur-3xl"></div>
              <div className="absolute right-2/20 h-28 w-26 rounded-full bg-[#187121] mix-blend-color-dodge blur-lg md:left-15/20 md:h-77 md:w-77 md:blur-3xl"></div>
              <div className="absolute -right-1/14 h-28 w-26 rounded-full bg-[#6C2FA9] mix-blend-color-dodge blur-lg md:-right-1/7 md:h-77 md:w-77 md:blur-3xl"></div>
            </div>
            {/* now content */}
            <div className="absolute bottom-0 w-full px-4 pb-20 md:px-20">
              <p className="max-w-xl text-sm leading-[150%] font-medium text-white/90 md:text-[16px]">
                Welcome to the introduction of our AI-powered duplicable voice
                generator, a groundbreaking technology that is redefining the
                possibilities of voice synthesis hingga terdengar secara nyata.
              </p>
              <button className="font-tomorrow pointer relative my-11 flex h-11 w-63 cursor-pointer items-center justify-center gap-3 text-sm capitalize transition-all duration-100 active:scale-105">
                <Image
                  src={"/home/_outline_button.svg"}
                  alt="button background"
                  fill
                />
                <Image
                  src={"/home/voiceprint-line.svg"}
                  alt="voice icon"
                  width={18}
                  height={17}
                />
                Try now - for free
              </button>
              <h1 className="font-tachyon text-2xl md:text-[88px] md:leading-20">
                <span className="font-extralight text-[#CAC9FF]">
                  AI-POWERED
                </span>{" "}
                <br />
                <span className="ml-auto block text-end">VOICE CHANGER</span>
              </h1>
            </div>
          </div>
        </div>
        <div className="font-tomorrow my-10 grid min-h-18 grid-cols-2 gap-4 rounded-l-full rounded-r-full border border-white/7 bg-white/2 p-6 text-xs md:grid-cols-4 md:gap-0 md:px-20 md:text-sm">
          <p className="flex items-center gap-2 md:justify-center">
            <Check className="shrink-0" /> Support 100+ languages
          </p>
          <p className="flex items-center gap-2 md:justify-center">
            <Check className="shrink-0" /> Optimized sound noise summary
          </p>
          <p className="flex items-center gap-2 md:justify-center">
            <Check className="shrink-0" /> MP3 & WAV Export
          </p>
          <p className="flex items-center gap-2 md:justify-center">
            <Check className="shrink-0" /> MP3 & WAV Export
          </p>
        </div>
      </header>
      <section className="w-screen overflow-hidden pt-8 md:pt-34">
        <div className="flex flex-col gap-4 px-4 md:flex-row md:gap-28 md:px-20">
          <h3 className="text-2xl md:text-[40px]">
            HIGH ACCURACY PRODUCT, EASY TO USE.
          </h3>
          <p className="font-tomorrow w-77 text-[16px] text-white/70">
            Advanced AI algorithms, designed with a focus on high accuracy and
            ease of use by understanding the importance of delivering the right
            results while ensuring a seamless user experience.
          </p>
        </div>
        <div className="relative mt-18 w-full justify-between gap-1 px-4 py-4 md:flex md:aspect-[1.77] md:px-20">
          <Image
            src={"/home/section2-bg.svg"}
            alt={"background image"}
            fill
            style={{ objectFit: "cover" }}
          />
          <div className="_right font-tomorrow z-10 flex max-w-md flex-col gap-6 py-4 pr-2">
            <div className="_card pt-6 pb-12">
              <div className="relative mb-6 h-25 w-25">
                <Image
                  src={"/home/VoiceDetection.svg"}
                  alt="voice detection icon"
                  fill
                />
              </div>
              <h5 className="mb-4 text-2xl">Emotion Detection in Voice</h5>
              <p className="">
                Emotion detection in voice, also known as speech emotion
                recognition, is a technique used in voice AI to analyze and
                identify the emotional state of a speaker based on their voice
                characteristics
              </p>
            </div>
            <div className="_card pt-6 pb-12">
              <div className="relative mb-6 h-25 w-25">
                <Image
                  src={"/home/VoiceCloning.svg"}
                  alt="voice detection icon"
                  fill
                />
              </div>
              <h5 className="mb-4 text-2xl">Emotion Detection in Voice</h5>
              <p className="">
                Emotion detection in voice, also known as speech emotion
                recognition, is a technique used in voice AI to analyze and
                identify the emotional state of a speaker based on their voice
                characteristics
              </p>
            </div>
          </div>

          <aside className="_left font-tomorrow z-10 pt-6 md:w-1/2 md:pt-16">
            <div className="ml-auto flex min-h-90 max-w-xl flex-col gap-7 border border-white/15 bg-linear-to-b from-[#15181E] to-[#060910] p-10 shadow-2xl shadow-[#060910]">
              <h5 className="flex items-center justify-between text-2xl">
                <span className="opacity-90">Generate Voice</span>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="opacity-25" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Latest Ai-Voice Models</p>
                  </TooltipContent>
                </Tooltip>
              </h5>
              {/* bruh does this needs to be in form or just static ui design */}
              <div className="flex items-center justify-between">
                <div className="flex h-13 w-38 max-w-xs cursor-pointer items-center justify-center gap-4 bg-white/5 text-[14px] file:h-10 md:w-48">
                  <span>Chose File</span>
                  <span className="relative h-[15px] w-[17px]">
                    <Image
                      src={"/home/UploadIcon.svg"}
                      alt="upload icon"
                      fill
                    ></Image>
                  </span>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      className="flex cursor-pointer items-center gap-2 rounded-none bg-white/5 text-[#BDBDBD] select-none"
                      variant={"secondary"}
                    >
                      <span>Open</span> <ChevronDown />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="rounded-none">
                    <DropdownMenuLabel>Available Models</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Siri</DropdownMenuItem>
                    <DropdownMenuItem>John</DropdownMenuItem>
                    <DropdownMenuItem>Zack</DropdownMenuItem>
                    <DropdownMenuItem>Ramesh</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="flex flex-col gap-3">
                <p className="text-[16px] opacity-90 select-none">
                  Input paragraphs here
                </p>
                <div className="h-29 w-full bg-[#060910] p-4">
                  <p className="text-[14px] opacity-30 select-none">
                    Can you give me exercise support...
                  </p>
                </div>
              </div>
              <Button className="cursor-pointer rounded-none bg-[#624AF3] text-[14px] tracking-widest text-white/90 hover:bg-[#624AF3] active:scale-105">
                GENERATE
              </Button>
            </div>
            <div></div>
          </aside>
        </div>
      </section>
      <section></section>
      <section></section>
      <section></section>
    </main>
  );
}
