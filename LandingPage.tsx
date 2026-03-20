import clsx from "clsx";
import { useState } from "react";
import svgPaths from "./svgPaths";

/** Картинки лежат в `public/` (имена совпадают с путями ниже). */
const imgHero = "/hero.png";
const imgThreeSteps = "/three-steps.png";
const imgManuscripts = "/manuscripts.png";
const imgLight = "/light.png";
const imgBusinessman = "/businessman.png";
const imgContentManager = "/content-manager.png";
const imgPr = "/pr.png";
const imgSmm = "/smm.png";
const imgExpert = "/expert.png";
const imgCreative = "/creative.png";
const imgApproved = "/APPROVED.png";
const imgStrategy = "/strategy.png";
const imgSmart = "/smart.png";
const imgReady = "/ready.png";
const imgBrevity = "/brevity.png";
const imgTransition = `${import.meta.env.BASE_URL}image/transition.svg`;

/** Viewport-wide background strip; parent must be position:relative (or absolute). Uses --app-vw (px) on html from App — needed on 2K with transform scale + zoom where 100vw is unreliable. */
function FullBleedBg({
  className,
  style,
  noRounded,
}: {
  className?: string;
  style?: React.CSSProperties;
  /** Set on the root page strip only — full-height canvas should stay square at the outer edge. */
  noRounded?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={clsx(
        "pointer-events-none absolute inset-y-0 -z-10 left-0 w-full max-md:right-0 md:left-[calc(50%-(var(--app-vw,100vw)/2))] md:w-[var(--app-vw,100vw)] md:right-auto min-w-0",
        !noRounded && "rounded-[24px] md:rounded-[32px]",
        className
      )}
      style={style}
    />
  );
}

type BackgroundImage15Props = {
  additionalClassNames?: string;
};

function BackgroundImage15({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage15Props>) {
  return (
    <div style={{ "--transform-inner-width": "1185", "--transform-inner-height": "65" } as React.CSSProperties} className={clsx("absolute flex items-center justify-center", additionalClassNames)}>
      {children}
    </div>
  );
}
type AppBackgroundImage3Props = {
  additionalClassNames?: string;
};

function AppBackgroundImage3({ children, additionalClassNames = "" }: React.PropsWithChildren<AppBackgroundImage3Props>) {
  return (
    <div style={{ backgroundImage: "linear-gradient(135deg, rgb(10, 10, 10) 0%, rgb(13, 13, 13) 10%, rgb(16, 16, 16) 20%, rgb(19, 19, 19) 30%, rgb(22, 22, 22) 40%, rgb(25, 25, 25) 50%, rgb(29, 29, 29) 60%, rgb(32, 32, 32) 70%, rgb(35, 35, 35) 80%, rgb(39, 39, 39) 90%, rgb(42, 42, 42) 100%)" }} className={clsx("content-stretch flex items-center justify-center relative rounded-[16px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0", additionalClassNames)}>
      {children}
    </div>
  );
}

function AppBackgroundImage2({ children }: React.PropsWithChildren<{}>) {
  return (
    <div style={{ backgroundImage: "linear-gradient(135deg, rgba(107, 39, 50, 0.1) 0%, rgba(107, 39, 50, 0.05) 100%)" }} className="content-stretch flex items-center justify-center px-[14px] relative rounded-[16px] shrink-0 size-[56px]">
      {children}
    </div>
  );
}
type BackgroundImage14Props = {
  additionalClassNames?: string;
};

function BackgroundImage14({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage14Props>) {
  return (
    <div style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties} className={clsx("flex items-center justify-center relative shrink-0", additionalClassNames)}>
      {children}
    </div>
  );
}
type ContainerBackgroundImage9Props = {
  additionalClassNames?: string;
};

function ContainerBackgroundImage9({ children, additionalClassNames = "" }: React.PropsWithChildren<ContainerBackgroundImage9Props>) {
  return (
    <div className={clsx("absolute content-stretch flex flex-col h-[180px] items-start opacity-5 px-[-18.044px] w-[61.175px]", additionalClassNames)}>
      <BackgroundImage14 additionalClassNames="h-[196.289px] w-full">{children}</BackgroundImage14>
    </div>
  );
}

function BackgroundImage13({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 w-[120px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end relative w-full">{children}</div>
    </div>
  );
}

function BackgroundImage12({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 w-[120px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative w-full">{children}</div>
    </div>
  );
}

function BackgroundImage11({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-[rgba(255,255,255,0.5)] relative rounded-[16px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-full">
      <div className="content-stretch flex gap-[16px] items-start p-[16px] relative w-full">{children}</div>
    </div>
  );
}

function BackgroundImage10({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative rounded-[16px] shrink-0 size-[100px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[16px]">{children}</div>
    </div>
  );
}
type BackgroundImage9Props = {
  additionalClassNames?: string;
};

function BackgroundImage9({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage9Props>) {
  return (
    <div className={clsx("relative", additionalClassNames)}>
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">{children}</div>
    </div>
  );
}
type ContainerBackgroundImage8Props = {
  additionalClassNames?: string;
};

function ContainerBackgroundImage8({ children, additionalClassNames = "" }: React.PropsWithChildren<ContainerBackgroundImage8Props>) {
  return (
    <div className={clsx("relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[16px] py-[8px] relative">{children}</div>
    </div>
  );
}
type ContainerBackgroundImage7Props = {
  additionalClassNames?: string;
};

function ContainerBackgroundImage7({ children, additionalClassNames = "" }: React.PropsWithChildren<ContainerBackgroundImage7Props>) {
  return (
    <div className={clsx("relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">{children}</div>
    </div>
  );
}
type BackgroundImage8Props = {
  additionalClassNames?: string;
};

function BackgroundImage8({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage8Props>) {
  return (
    <div className={clsx("relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">{children}</div>
    </div>
  );
}
type BackgroundImage7Props = {
  additionalClassNames?: string;
};

function BackgroundImage7({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage7Props>) {
  return (
    <div className={additionalClassNames}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] relative size-full">{children}</div>
    </div>
  );
}
type BackgroundImage6Props = {
  additionalClassNames?: string;
};

function BackgroundImage6({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage6Props>) {
  return <BackgroundImage7 additionalClassNames={clsx("relative shrink-0 size-[40px]", additionalClassNames)}>{children}</BackgroundImage7>;
}

function BackgroundImage5({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[20px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        {children}
      </svg>
    </div>
  );
}

function BackgroundImage4({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[16px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        {children}
      </svg>
    </div>
  );
}

function IconBackgroundImage9({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[40px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Icon">{children}</g>
      </svg>
    </div>
  );
}

function IconBackgroundImage8({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[32px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">{children}</g>
      </svg>
    </div>
  );
}

function IconBackgroundImage7({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[12px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">{children}</g>
      </svg>
    </div>
  );
}
type FaqAccordionItemProps = {
  question: string;
  answer: string;
};

function FaqAccordionItem({ question, answer }: FaqAccordionItemProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-[rgba(255,255,255,0.5)] relative rounded-[16px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-full">
      <div className="overflow-clip rounded-[inherit] size-full">
        <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="w-full text-left cursor-pointer">
          <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
            <div className="content-stretch flex items-center justify-between gap-[16px] relative shrink-0 w-full">
              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[30px] not-italic relative shrink-0 text-[#0a0a0a] text-[20px] md:text-[24px] whitespace-normal">{question}</p>
              <div className={clsx("flex items-center justify-center relative shrink-0 transition-transform duration-200", open && "rotate-180")}>
                <ContainerBackgroundImage2 additionalClassNames="shrink-0" />
              </div>
            </div>
          </div>
        </button>
        {open ? (
          <div className="content-stretch flex flex-col px-[32px] pb-[32px] pt-0 relative w-full">
            <div aria-hidden="true" className="border-[rgba(10,10,10,0.05)] border-solid border-t-[0.8px] mb-[16px] w-full" />
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[28.9px] not-italic relative shrink-0 text-[#4a4a4a] text-[16px] md:text-[17px] w-full">{answer}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
type ContainerBackgroundImage5Props = {
  additionalClassNames?: string;
};

function ContainerBackgroundImage5({ children, additionalClassNames = "" }: React.PropsWithChildren<ContainerBackgroundImage5Props>) {
  return (
    <div className={clsx("relative shrink-0 w-full", additionalClassNames)}>
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center relative size-full">{children}</div>
      </div>
    </div>
  );
}

function IconBackgroundImage6({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[28px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
        <g id="Icon">{children}</g>
      </svg>
    </div>
  );
}
type ContainerBackgroundImage4Props = {
  additionalClassNames?: string;
};

function ContainerBackgroundImage4({ children, additionalClassNames = "" }: React.PropsWithChildren<ContainerBackgroundImage4Props>) {
  return (
    <div className={clsx("relative shrink-0 w-full", additionalClassNames)}>
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between relative size-full">{children}</div>
      </div>
    </div>
  );
}
type IconBackgroundImage5Props = {
  additionalClassNames?: string;
};

function IconBackgroundImage5({ children, additionalClassNames = "" }: React.PropsWithChildren<IconBackgroundImage5Props>) {
  return (
    <div className={clsx("size-[24px]", additionalClassNames)}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">{children}</g>
      </svg>
    </div>
  );
}

function BackgroundImage3({ children }: React.PropsWithChildren<{}>) {
  return (
    <BackgroundImage4>
      <g id="Icon">{children}</g>
    </BackgroundImage4>
  );
}

function BackgroundImage2({ children }: React.PropsWithChildren<{}>) {
  return (
    <BackgroundImage5>
      <g id="Icon">{children}</g>
    </BackgroundImage5>
  );
}
type AppBackgroundImage1Props = {
  text: string;
  text1: string;
};

function AppBackgroundImage1({ text, text1 }: AppBackgroundImage1Props) {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 whitespace-nowrap">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[42px] relative shrink-0 text-[#0a0a0a] text-[24px] tracking-[-0.7px]">{text}</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[27.2px] relative shrink-0 text-[#4a4a4a] text-[16px]">{text1}</p>
    </div>
  );
}
type ContainerBackgroundImage3Props = {
  text: string;
  text1: string;
};

function ContainerBackgroundImage3({ text, text1 }: ContainerBackgroundImage3Props) {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[43px] items-start not-italic relative shrink-0 whitespace-nowrap">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[21px] relative shrink-0 text-[#0a0a0a] text-[14px]">{text}</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] relative shrink-0 text-[#4a4a4a] text-[12px]">{text1}</p>
    </div>
  );
}
type BackgroundImage1Props = {
  additionalClassNames?: string;
  src: string;
};

function BackgroundImage1({ additionalClassNames = "", src }: BackgroundImage1Props) {
  return (
    <div className={clsx("absolute left-0 top-0", additionalClassNames)}>
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={src} />
    </div>
  );
}
type ContainerBackgroundImage2Props = {
  additionalClassNames?: string;
};

function ContainerBackgroundImage2({ additionalClassNames = "" }: ContainerBackgroundImage2Props) {
  return (
    <BackgroundImage7 additionalClassNames={clsx("bg-[#f5f1e8] relative rounded-[26843500px] size-[40px]", additionalClassNames)}>
      <BackgroundImage2>
        <path d="M5 7.5L10 12.5L15 7.5" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
      </BackgroundImage2>
    </BackgroundImage7>
  );
}
type BackgroundImageAndTextProps = {
  text: string;
};

function BackgroundImageAndText({ text }: BackgroundImageAndTextProps) {
  return (
    <div className="bg-[rgba(107,39,50,0.1)] content-stretch flex items-center justify-center px-[16px] py-[12px] relative rounded-[26843500px] shrink-0">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-none not-italic relative shrink-0 text-[#6b2732] text-[11px] tracking-[0.275px] uppercase whitespace-nowrap">{text}</p>
    </div>
  );
}
type AppBackgroundImageAndText1Props = {
  text: string;
};

function AppBackgroundImageAndText1({ text }: AppBackgroundImageAndText1Props) {
  return (
    <div className="bg-[rgba(74,74,74,0.1)] content-stretch flex items-center justify-center px-[16px] py-[12px] relative rounded-[26843500px] shrink-0">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-none not-italic relative shrink-0 text-[#4a4a4a] text-[11px] tracking-[0.275px] uppercase whitespace-nowrap">{text}</p>
    </div>
  );
}
type AppBackgroundImageProps = {
  text: string;
  text1: string;
};

function AppBackgroundImage({ text, text1 }: AppBackgroundImageProps) {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 whitespace-nowrap">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[39px] relative shrink-0 text-[#0a0a0a] text-[24px] tracking-[-0.65px]">{text}</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[25.6px] relative shrink-0 text-[#4a4a4a] text-[16px]">{text1}</p>
    </div>
  );
}
type AppBackgroundImageAndTextProps = {
  text: string;
};

function AppBackgroundImageAndText({ text }: AppBackgroundImageAndTextProps) {
  return (
    <div className="bg-[rgba(184,146,79,0.1)] content-stretch flex items-center justify-center px-[16px] py-[12px] relative rounded-[26843500px] shrink-0">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-none not-italic relative shrink-0 text-[#b8924f] text-[11px] tracking-[0.275px] uppercase whitespace-nowrap">{text}</p>
    </div>
  );
}
type ContainerBackgroundImage1Props = {
  text: string;
  text1: string;
};

function ContainerBackgroundImage1({ text, text1 }: ContainerBackgroundImage1Props) {
  return (
    <div className="h-[49px] relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] h-full items-start not-italic relative whitespace-nowrap">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#0a0a0a] text-[16px]">{text}</p>
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] relative shrink-0 text-[#4a4a4a] text-[14px]">{text1}</p>
      </div>
    </div>
  );
}
type SectionBackgroundImageProps = {
  text: string;
  text1: string;
};

function SectionBackgroundImage({ text, text1 }: SectionBackgroundImageProps) {
  return (
    <div className="content-stretch flex min-w-0 flex-col gap-[12px] items-start not-italic relative shrink-0 w-full">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[33px] relative shrink-0 text-[#0a0a0a] text-[20px] tracking-[-0.55px] w-full break-words">{text}</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[27.2px] relative shrink-0 text-[#4a4a4a] text-[16px] w-full min-w-0 max-w-full break-words">{text1}</p>
    </div>
  );
}

function IconBackgroundImage4() {
  return (
    <BackgroundImage4>
      <g clipPath="url(#clip0_1_965)" id="Icon">
        <path d={svgPaths.p874e300} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        <path d="M13.3333 2V4.66667" id="Vector_2" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        <path d="M14.6667 3.33333H12" id="Vector_3" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        <path d="M2.66667 11.3333V12.6667" id="Vector_4" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        <path d="M3.33333 12H2" id="Vector_5" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
      </g>
      <defs>
        <clipPath id="clip0_1_965">
          <rect fill="white" height="16" width="16" />
        </clipPath>
      </defs>
    </BackgroundImage4>
  );
}

function IconBackgroundImage3() {
  return (
    <BackgroundImage3>
      <path d={svgPaths.p39be50} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
    </BackgroundImage3>
  );
}

function IconBackgroundImage2() {
  return (
    <BackgroundImage3>
      <path d="M12 4L4 12" id="Vector" stroke="var(--stroke-0, #4A4A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
      <path d="M4 4L12 12" id="Vector_2" stroke="var(--stroke-0, #4A4A4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
    </BackgroundImage3>
  );
}
type ContainerBackgroundImageAndTextProps = {
  text: string;
};

function ContainerBackgroundImageAndText({ text }: ContainerBackgroundImageAndTextProps) {
  return (
    <div className="bg-[#f5f1e8] relative rounded-[14px] shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[16px] py-[12px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">{text}</p>
        </div>
      </div>
    </div>
  );
}
type BackgroundImageProps = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function BackgroundImage({ text, text1, additionalClassNames = "" }: BackgroundImageProps) {
  return (
    <div className={clsx("content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0", additionalClassNames)}>
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[39px] relative shrink-0 text-[#0a0a0a] text-[24px] tracking-[-0.65px] whitespace-nowrap">{text}</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[25.6px] min-w-full relative shrink-0 text-[#4a4a4a] text-[16px] w-[min-content] min-[2560px]:w-full min-[2560px]:max-w-none min-[2560px]:break-words">{text1}</p>
    </div>
  );
}

function IconBackgroundImage1() {
  return (
    <BackgroundImage4>
      <g clipPath="url(#clip0_1_1043)" id="Icon">
        <path d={svgPaths.p39ee6532} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        <path d={svgPaths.p17134c00} id="Vector_2" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
      </g>
      <defs>
        <clipPath id="clip0_1_1043">
          <rect fill="white" height="16" width="16" />
        </clipPath>
      </defs>
    </BackgroundImage4>
  );
}
type ContainerBackgroundImageProps = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function ContainerBackgroundImage({ text, text1, additionalClassNames = "" }: ContainerBackgroundImageProps) {
  return (
    <div className={clsx("absolute bg-[rgba(255,255,255,0.95)] content-stretch flex flex-col gap-[4px] items-start px-[24px] py-[16px] rounded-[16px]", additionalClassNames)}>
      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.08)]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[19.5px] not-italic relative shrink-0 text-[#6b2732] text-[13px] whitespace-nowrap">{text}</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[22.5px] not-italic relative shrink-0 text-[#0a0a0a] text-[15px] whitespace-nowrap">{text1}</p>
    </div>
  );
}

function IconBackgroundImage() {
  return (
    <BackgroundImage2>
      <path d="M4.16667 10H15.8333" id="Vector" stroke="var(--stroke-0, #FAF7F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
      <path d={svgPaths.p1ae0b780} id="Vector_2" stroke="var(--stroke-0, #FAF7F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
    </BackgroundImage2>
  );
}

type LandingPageProps = {
  /** On viewports ≥2560px, App applies 1.2× zoom (compensated by transform scale). */
  xlTextZoom?: number;
};

export default function LandingPage({ xlTextZoom = 1 }: LandingPageProps) {
  // md:h-[11820px] — if you change height, sync any scale logic that depends on it
  return (
    <div
      className="relative mx-auto w-full min-w-0 max-w-[1920px] min-h-0 h-auto md:h-[11820px]"
      data-name="Landing page design for ContentZavod AI"
      style={{ zoom: xlTextZoom }}
    >
      <FullBleedBg noRounded className="bg-[#f5efe1]" />
      <div className="relative z-[1] md:absolute md:left-0 md:top-0 w-full md:h-[857px] overflow-x-visible overflow-y-visible" data-name="Hero">
        <div
          className="absolute inset-y-0 top-0 z-0 bg-[#faf7f0] h-auto min-h-full max-md:right-0 md:h-full md:min-h-0 md:left-[calc(50%-(var(--app-vw,100vw)/2))] md:w-[var(--app-vw,100vw)] min-w-0"
          aria-hidden
        />
        {/* Photo under the transition SVG; labels + badge sit in Main Content above (z-10) */}
        <div
          className="pointer-events-none absolute right-[64px] top-[64px] z-[1] hidden h-[400px] w-full max-w-[calc(100%-128px)] md:right-[160px] md:top-[103px] md:block md:h-[649px] md:w-[525px] md:max-w-[525px]"
          data-name="Hero photo"
          aria-hidden
        >
          <div className="absolute inset-x-0 top-0 h-[400px] w-full overflow-hidden md:h-[649.075px]" data-name="Image (Dostoevsky editorial style)">
            <img alt="" className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none" src={imgHero} />
          </div>
        </div>
        <div
          className="pointer-events-none absolute bottom-0 left-0 z-[6] w-full max-md:right-0 md:left-[calc(50%-(var(--app-vw,100vw)/2))] md:w-[var(--app-vw,100vw)] min-w-0 [--lift:min(11vw,64px)] md:[--lift:min(6vw,88px)]"
          aria-hidden
        >
          <div className="absolute inset-x-0 bottom-0 z-0 h-[var(--lift)] bg-[#f5efe1]" />
          <img
            src={imgTransition}
            alt=""
            className="absolute bottom-0 left-0 right-0 z-[1] mx-auto block h-auto w-full max-w-full min-w-0 -translate-y-[var(--lift)] select-none object-contain object-bottom"
            decoding="async"
            aria-hidden
          />
        </div>
        <div className="relative z-[10] md:absolute content-stretch flex flex-col md:flex-row items-start md:items-center justify-start md:justify-between md:left-0 px-[64px] md:px-[160px] pt-[64px] md:pt-0 md:top-[103px] w-full gap-[24px] md:gap-0 pb-[min(22vw,120px)] md:pb-0" data-name="Main Content">
        <div className="content-stretch flex flex-col gap-[20px] md:gap-[32px] items-start relative shrink-0 w-full md:w-auto" data-name="Container">
          <div className="content-stretch flex flex-col gap-[12px] md:gap-[24px] items-start not-italic relative shrink-0" data-name="Container">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.1] md:leading-[0.6] relative shrink-0 text-[#0a0a0a] text-[36px] md:text-[72px] tracking-[-1.7916px]">Пиши</p>
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.1] md:leading-[0.6] relative shrink-0 text-[#0a0a0a] text-[36px] md:text-[72px] tracking-[-1.7916px]">с кайфом</p>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[15px] md:text-[19px] w-full md:w-[508px]">ContentZavod AI | R4W помогает создавать понятный, структурированный и осмысленный контент без сложных промптов.</p>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[14px] md:text-[16px] w-full md:w-[472px]">Ответьте на несколько вопросов — и получите готовую статью, которую можно использовать в работе.</p>
          </div>
          <div className="content-stretch flex flex-col md:flex-row gap-[12px] md:gap-[16px] items-stretch md:items-center relative shrink-0 w-full md:w-auto" data-name="Container">
            <div className="bg-[#6b2732] relative rounded-[14px] shrink-0 w-full md:w-auto min-h-[48px]" data-name="Button">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6px] items-center justify-center px-[32px] py-[16px] relative min-h-[48px]">
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[#faf7f0] text-[16px] text-center whitespace-nowrap">Попробовать</p>
                <IconBackgroundImage />
              </div>
            </div>
            <div className="min-h-[48px] h-auto md:h-[56px] relative rounded-[14px] shrink-0 w-full md:w-[203px]" data-name="Button">
              <div aria-hidden="true" className="absolute border-[#6b2732] border-[1.6px] border-solid inset-0 pointer-events-none rounded-[14px]" />
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[33.6px] py-[17.6px] relative size-full">
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[#6b2732] text-[16px] text-center whitespace-nowrap">Как это работает</p>
              </div>
            </div>
          </div>
          <div className="bg-[#f5f1e8] content-stretch flex gap-[8px] items-center px-[32px] md:px-[48px] py-[10px] md:py-[12px] relative rounded-[26843500px] shrink-0 w-full md:w-[291px]" data-name="Container">
            <div className="relative shrink-0 size-[12px]" data-name="Vector">
              <div className="absolute inset-[-5.56%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3334">
                  <path d={svgPaths.p3bd79540} id="Vector" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                </svg>
              </div>
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#4a4a4a] text-[14px] whitespace-nowrap">Сейчас в Telegram</p>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] not-italic relative shrink-0 text-[#4a4a4a] text-[16px] whitespace-nowrap">•</p>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic opacity-50 relative shrink-0 text-[#4a4a4a] text-[14px] whitespace-nowrap">скоро веб</p>
          </div>
        </div>
        <div className="relative z-[10] h-[400px] md:h-[649px] shrink-0 w-full md:w-[525px] hidden md:block pointer-events-auto" data-name="Container">
          <ContainerBackgroundImage text="Тема" text1="Контент без боли" additionalClassNames="left-[-42.04px] top-[97.35px]" />
          <ContainerBackgroundImage text="Аудитория" text1="Маркетологи" additionalClassNames="h-[83.6px] left-[397.4px] top-[272.6px]" />
          <div className="absolute bg-[rgba(255,255,255,0.95)] content-stretch flex flex-col gap-[4px] h-[82.1px] items-start left-[26.27px] px-[24px] py-[16px] rounded-[16px] top-[414px] min-[2560px]:top-[360px] w-[186.125px]" data-name="Container">
            <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.08)]" />
            <p className="font-['Inter:Medium',sans-serif] font-medium leading-[19.5px] not-italic relative shrink-0 text-[#6b2732] text-[13px] whitespace-nowrap">Готовая статья</p>
            <div className="content-stretch flex gap-[8px] h-[21px] items-center relative shrink-0" data-name="Container">
              <IconBackgroundImage1 />
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">Структурировано</p>
            </div>
          </div>
        </div>
        </div>
      </div>
      <div className="md:absolute content-stretch flex h-auto md:h-[32px] items-center justify-between px-[64px] md:px-40 py-[16px] md:py-0 md:left-0 md:right-0 md:top-[24px] w-full z-20" data-name="Header">
        <ContainerBackgroundImage7 additionalClassNames="h-[32px] w-[164.175px]">
          <div className="bg-[#0a0a0a] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[6px] relative size-full">
              <BackgroundImage5>
                <g clipPath="url(#clip0_1_997)" id="Icon">
                  <path d={svgPaths.p24941500} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d="M16.6667 2.5V5.83333" id="Vector_2" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d="M18.3333 4.16667H15" id="Vector_3" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d="M3.33333 14.1667V15.8333" id="Vector_4" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d="M4.16667 15H2.5" id="Vector_5" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </g>
                <defs>
                  <clipPath id="clip0_1_997">
                    <rect fill="white" height="20" width="20" />
                  </clipPath>
                </defs>
              </BackgroundImage5>
            </div>
          </div>
          <div className="flex-[1_0_0] h-[25.5px] min-h-px min-w-px relative" data-name="Text">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
              <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[25.5px] left-0 not-italic text-[#0a0a0a] text-[17px] top-[-1.2px] tracking-[-0.425px] whitespace-nowrap">ContentZavod AI</p>
            </div>
          </div>
        </ContainerBackgroundImage7>
      </div>
      <div className="relative z-0 md:absolute content-stretch flex flex-col gap-[24px] md:gap-[48px] items-center md:left-0 px-[64px] md:px-[160px] py-[48px] md:py-[80px] md:top-[1842px] w-full" data-name="Section">
        <FullBleedBg className="bg-[#f5efe1]" />
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.2] md:leading-[59.123px] not-italic relative shrink-0 text-[#0a0a0a] text-[24px] md:text-[54px] text-center tracking-[-0.54px]">Три шага — и материал готов</p>
        <div className="content-stretch flex flex-col md:flex-row items-start justify-between relative shrink-0 w-full gap-[24px] md:gap-0 min-[2560px]:gap-[48px]" data-name="Container">
          <div className="content-stretch flex flex-col gap-[20px] md:gap-[32px] items-start relative shrink-0 w-full md:w-[498px] min-[2560px]:md:w-[620px]" data-name="Container">
            <div className="content-stretch flex gap-[8px] md:gap-[12px] items-start relative shrink-0 w-full min-[2560px]:gap-[20px]" data-name="Container">
              <p className="font-['Inter:Bold',sans-serif] font-bold leading-[40px] md:leading-[56px] not-italic opacity-20 relative shrink-0 text-[#6b2732] text-[40px] md:text-[56px] tracking-[-2.8px] whitespace-nowrap">01</p>
              <div className="content-stretch flex gap-[12px] items-start relative shrink-0 min-[2560px]:gap-[16px] min-w-0 flex-1">
                <div className="content-stretch flex h-[39px] items-center relative shrink-0">
                  <IconBackgroundImage5 additionalClassNames="relative shrink-0">
                    <path d={svgPaths.pace200} id="Vector" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d="M9 12L11 14L15 10" id="Vector_2" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </IconBackgroundImage5>
                </div>
                <BackgroundImage text="Ответьте на вопросы" text1="Расскажите, о чём текст, для кого он и какую задачу должен решить." additionalClassNames="w-[386px] min-[2560px]:w-[min(480px,100%)] min-[2560px]:max-w-none" />
              </div>
            </div>
            <div className="content-stretch flex gap-[8px] md:gap-[12px] items-start relative shrink-0 min-[2560px]:gap-[20px]" data-name="Container">
              <p className="font-['Inter:Bold',sans-serif] font-bold leading-[40px] md:leading-[56px] not-italic opacity-40 relative shrink-0 text-[#6b2732] text-[40px] md:text-[56px] tracking-[-2.8px] whitespace-nowrap">02</p>
              <div className="content-stretch flex gap-[8px] md:gap-[12px] items-start relative shrink-0 flex-1 min-w-0 min-[2560px]:gap-[16px]">
                <div className="content-stretch flex h-[28px] md:h-[39px] items-center relative shrink-0">
                  <IconBackgroundImage5 additionalClassNames="relative shrink-0">
                    <path d={svgPaths.p1b8b3180} id="Vector" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </IconBackgroundImage5>
                </div>
                <div className="content-stretch flex flex-col gap-[8px] md:gap-[12px] items-start not-italic relative shrink-0 w-full md:w-[364px] min-[2560px]:md:w-[min(520px,100%)] min-[2560px]:max-w-none">
                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.4] md:leading-[39px] relative shrink-0 text-[#0a0a0a] text-[18px] md:text-[24px] tracking-[-0.65px]">Получите структуру и смысл</p>
                  <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.5] md:leading-[25.6px] relative shrink-0 text-[#4a4a4a] text-[14px] md:text-[16px] w-full md:w-[342px] min-[2560px]:md:w-full">Сервис собирает контекст и превращает его в логичный и структурированный материал.</p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[8px] md:gap-[12px] items-start relative shrink-0 min-[2560px]:gap-[20px]" data-name="Container">
              <p className="font-['Inter:Bold',sans-serif] font-bold leading-[40px] md:leading-[56px] not-italic opacity-60 relative shrink-0 text-[#6b2732] text-[40px] md:text-[56px] tracking-[-2.8px] whitespace-nowrap">03</p>
              <div className="content-stretch flex gap-[12px] items-start relative shrink-0 min-[2560px]:gap-[16px] min-w-0 flex-1">
                <div className="content-stretch flex h-[39px] items-center relative shrink-0">
                  <IconBackgroundImage5 additionalClassNames="relative shrink-0">
                    <path d={svgPaths.pb47f400} id="Vector" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d={svgPaths.p17a13100} id="Vector_2" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d="M9 15L11 17L15 13" id="Vector_3" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </IconBackgroundImage5>
                </div>
                <BackgroundImage text="Используйте в работе" text1="Берите готовую статью как есть или быстро адаптируйте под свой стиль." additionalClassNames="w-[323px] min-[2560px]:w-[min(480px,100%)] min-[2560px]:max-w-none" />
              </div>
            </div>
            <div className="hidden md:block md:absolute bg-white md:left-[89px] rounded-[24px] md:top-[430px] md:w-[223px]" data-name="Container">
              <div className="content-stretch flex gap-[12px] items-center overflow-clip pr-[12px] relative rounded-[inherit] w-full">
                <div className="h-[80px] relative shrink-0 w-[59px]" data-name="502fb1ca-349a-4f02-adb2-0b75c4df5315 1">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgThreeSteps} />
                </div>
                <div className="content-stretch flex flex-col gap-[2px] h-[38px] items-start not-italic relative shrink-0 whitespace-nowrap" data-name="Container">
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16.5px] relative shrink-0 text-[#b8924f] text-[11px] tracking-[0.275px] uppercase">редактор потока</p>
                  <p className="font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] relative shrink-0 text-[#4a4a4a] text-[13px]">следит за логикой</p>
                </div>
              </div>
              <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid inset-0 pointer-events-none rounded-[24px]" />
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full md:w-[529px]" data-name="App">
            <div className="bg-white content-stretch flex flex-col gap-[24px] items-start p-[20px] md:p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-full md:w-[526px]" data-name="Container">
              <ContainerBackgroundImage4 additionalClassNames="h-[32px]">
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[19.5px] not-italic relative shrink-0 text-[#6b2732] text-[13px] tracking-[0.325px] uppercase whitespace-nowrap">Шаг 1 • Вопросы</p>
                <div className="bg-[rgba(107,39,50,0.1)] relative rounded-[26843500px] shrink-0 size-[32px]" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[13.575px] pr-[13.587px] relative size-full">
                    <BackgroundImage8 additionalClassNames="h-[18px] w-[4.838px]">
                      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#6b2732] text-[12px] top-[-0.2px] whitespace-nowrap">1</p>
                    </BackgroundImage8>
                  </div>
                </div>
              </ContainerBackgroundImage4>
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[19.5px] not-italic relative shrink-0 text-[#4a4a4a] text-[13px] whitespace-nowrap">О чём текст?</p>
                  <ContainerBackgroundImageAndText text="Как создавать контент без выгорания" />
                </div>
                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[19.5px] not-italic relative shrink-0 text-[#4a4a4a] text-[13px] whitespace-nowrap">Для кого?</p>
                  <ContainerBackgroundImageAndText text="Контент-мейкеры, маркетологи" />
                </div>
                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[19.5px] not-italic relative shrink-0 text-[#4a4a4a] text-[13px] whitespace-nowrap">Какую задачу решает?</p>
                  <ContainerBackgroundImageAndText text="Помочь писать регулярно и с удовольствием" />
                </div>
              </div>
            </div>
            <div className="content-stretch flex h-[40px] items-start justify-center px-[242.8px] relative shrink-0 w-[526px]" data-name="Container">
              <BackgroundImage6 additionalClassNames="bg-[#b8924f] rounded-[26843500px]">
                <BackgroundImage2>
                  <path d="M4.16667 10H15.8333" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d={svgPaths.p1ae0b780} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </BackgroundImage2>
              </BackgroundImage6>
            </div>
            <div className="bg-white content-stretch flex flex-col gap-[24px] items-start p-[32px] relative rounded-[24px] shrink-0 w-[526px]" data-name="Container">
              <div aria-hidden="true" className="absolute border-[1.6px] border-[rgba(10,10,10,0.1)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)]" />
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[19.5px] not-italic relative shrink-0 text-[#b8924f] text-[13px] tracking-[0.325px] uppercase whitespace-nowrap">Шаг 2–3 • Готовая статья</p>
                <div className="bg-[rgba(184,146,79,0.1)] relative rounded-[26843500px] shrink-0" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[16px] py-[12px] relative">
                    <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-none not-italic relative shrink-0 text-[#b8924f] text-[11px] whitespace-nowrap">READY</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-none not-italic relative shrink-0 text-[#0a0a0a] text-[18px] tracking-[-0.45px] whitespace-nowrap">Как создавать контент без выгорания</p>
                <div className="h-[92px] relative shrink-0 w-[462px]" data-name="Container">
                  <div className="absolute bg-[rgba(10,10,10,0.05)] h-[8px] left-0 rounded-[26843500px] top-0 w-[458.4px]" data-name="Container" />
                  <div className="absolute bg-[rgba(10,10,10,0.05)] h-[8px] left-0 rounded-[26843500px] top-[16px] w-[435.475px]" data-name="Container" />
                  <div className="absolute bg-[rgba(10,10,10,0.05)] h-[8px] left-0 rounded-[26843500px] top-[32px] w-[403.388px]" data-name="Container" />
                  <div className="absolute bg-[rgba(10,10,10,0.05)] h-[8px] left-0 rounded-[26843500px] top-[52px] w-[458.4px]" data-name="Container" />
                  <div className="absolute bg-[rgba(10,10,10,0.05)] h-[8px] left-0 rounded-[26843500px] top-[68px] w-[421.725px]" data-name="Container" />
                  <div className="absolute bg-[rgba(10,10,10,0.05)] h-[8px] left-0 rounded-[26843500px] top-[84px] w-[389.638px]" data-name="Container" />
                </div>
                <div className="content-stretch flex gap-[8px] h-[26px] items-center relative shrink-0" data-name="Container">
                  <IconBackgroundImage1 />
                  <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#4a4a4a] text-[12px] whitespace-nowrap">Структурировано • Логично • Готово к использованию</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative z-0 md:absolute content-stretch flex flex-col gap-[24px] md:gap-[48px] items-center md:left-0 px-[64px] md:px-[160px] py-[48px] md:py-[80px] md:top-[2860px] w-full" data-name="Section">
        <FullBleedBg
          style={{ backgroundImage: "linear-gradient(rgb(250, 247, 240) 0%, rgb(248, 245, 237) 33.333%, rgb(247, 243, 235) 66.667%, rgb(245, 241, 232) 100%)" }}
        />
        <div className="relative shrink-0 w-full" data-name="Container">
          <div className="flex flex-col items-center size-full">
            <div className="content-stretch flex flex-col gap-[24px] items-center not-italic px-0 relative text-center w-full">
              <div className="content-stretch flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold items-center leading-[59.123px] relative shrink-0 text-[#0a0a0a] text-[54px] tracking-[-0.54px]">
                <p className="relative shrink-0 whitespace-nowrap">Не очередной генератор текста.</p>
                <p className="min-w-full relative shrink-0 w-[min-content]">Нормальный контент-опыт.</p>
              </div>
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[18px] max-w-[703px] w-full">ContentZavod AI | R4W не просто генерирует текст, а ведёт вас к результату через понятный сценарий. Вы отвечаете на вопросы, продукт собирает контекст и создаёт готовую статью.</p>
            </div>
          </div>
        </div>
        <div className="gap-x-[24px] gap-y-[32px] grid grid-cols-1 md:grid-cols-2 justify-items-stretch relative shrink-0 w-full" data-name="Container">
          <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[24px] md:gap-[32px] h-auto md:h-[440px] items-start p-[24px] md:p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-full min-w-0" data-name="Container">
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="App">
              <div className="bg-[rgba(74,74,74,0.1)] content-stretch flex items-center justify-center px-[16px] py-[12px] relative rounded-[26843500px] shrink-0" data-name="Container">
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-none not-italic relative shrink-0 text-[#4a4a4a] text-[12px] tracking-[0.3px] uppercase whitespace-nowrap">Обычные AI-сервисы</p>
              </div>
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[33px] not-italic relative shrink-0 text-[#0a0a0a] text-[24px] tracking-[-0.55px] whitespace-nowrap">Как раньше</p>
            </div>
            <div className="content-stretch flex flex-col gap-[20px] h-[164px] items-start relative shrink-0" data-name="App">
              <div className="content-stretch flex gap-[8px] items-center opacity-70 relative shrink-0" data-name="Container">
                <div className="bg-[rgba(74,74,74,0.1)] content-stretch flex items-center justify-center px-[4px] relative rounded-[26843500px] shrink-0 size-[24px]" data-name="Container">
                  <IconBackgroundImage2 />
                </div>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] not-italic relative shrink-0 text-[#4a4a4a] text-[16px] whitespace-nowrap">Нужен сложный промпт</p>
              </div>
              <div className="content-stretch flex gap-[8px] items-center opacity-70 relative shrink-0" data-name="Container">
                <div className="bg-[rgba(74,74,74,0.1)] content-stretch flex items-center justify-center px-[4px] relative rounded-[26843500px] shrink-0 size-[24px]" data-name="Container">
                  <IconBackgroundImage2 />
                </div>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] not-italic relative shrink-0 text-[#4a4a4a] text-[16px] whitespace-nowrap">Часто пишут шаблонно</p>
              </div>
              <div className="content-stretch flex gap-[8px] items-center opacity-70 relative shrink-0" data-name="Container">
                <div className="bg-[rgba(74,74,74,0.1)] content-stretch flex items-center justify-center px-[4px] relative rounded-[26843500px] shrink-0 size-[24px]" data-name="Container">
                  <IconBackgroundImage2 />
                </div>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] not-italic relative shrink-0 text-[#4a4a4a] text-[16px] whitespace-nowrap">Дают сырой результат</p>
              </div>
              <div className="content-stretch flex gap-[8px] items-center opacity-70 relative shrink-0" data-name="Container">
                <div className="bg-[rgba(74,74,74,0.1)] content-stretch flex items-center justify-center px-[4px] relative rounded-[26843500px] shrink-0 size-[24px]" data-name="Container">
                  <IconBackgroundImage2 />
                </div>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] not-italic relative shrink-0 text-[#4a4a4a] text-[16px] whitespace-nowrap">Не помогают выстроить процесс</p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip p-[24px] md:p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-full min-w-0" data-name="Container" style={{ backgroundImage: "linear-gradient(141.505deg, rgb(255, 255, 255) 0%, rgb(254, 253, 252) 14.286%, rgb(252, 251, 248) 28.571%, rgb(251, 249, 245) 42.857%, rgb(249, 247, 242) 57.143%, rgb(248, 245, 239) 71.429%, rgb(246, 243, 235) 85.714%, rgb(245, 241, 232) 100%)" }}>
            <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="App">
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="Container">
                <div className="bg-[#6b2732] content-stretch flex gap-[8px] items-center px-[16px] py-[12px] relative rounded-[26843500px] shrink-0" data-name="Container">
                  <div className="relative shrink-0 size-[14px]" data-name="Icon">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                      <g clipPath="url(#clip0_1_1036)" id="Icon">
                        <path d={svgPaths.p115b3700} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                        <path d="M11.6667 1.75V4.08333" id="Vector_2" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                        <path d="M12.8333 2.91667H10.5" id="Vector_3" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                        <path d="M2.33333 9.91667V11.0833" id="Vector_4" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                        <path d="M2.91667 10.5H1.75" id="Vector_5" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                      </g>
                      <defs>
                        <clipPath id="clip0_1_1036">
                          <rect fill="white" height="14" width="14" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-none not-italic relative shrink-0 text-[#faf7f0] text-[12px] tracking-[0.3px] uppercase whitespace-nowrap">ContentZavod AI | R4W</p>
                </div>
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[33px] not-italic relative shrink-0 text-[#0a0a0a] text-[24px] tracking-[-0.55px] whitespace-nowrap">Как надо</p>
                <div className="absolute bg-[rgba(184,146,79,0.1)] blur-[64px] left-[308px] rounded-[26843500px] size-[192px] top-[-83px]" data-name="App" />
              </div>
              <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-name="Container">
                <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
                  <div className="bg-[#6b2732] content-stretch flex items-center justify-center px-[4px] relative rounded-[26843500px] shrink-0 size-[24px]" data-name="Container">
                    <IconBackgroundImage3 />
                  </div>
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[#0a0a0a] text-[16px] whitespace-nowrap">Сам собирает контекст</p>
                </div>
                <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
                  <div className="bg-[#6b2732] content-stretch flex items-center justify-center px-[4px] relative rounded-[26843500px] shrink-0 size-[24px]" data-name="Container">
                    <IconBackgroundImage3 />
                  </div>
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[#0a0a0a] text-[16px] whitespace-nowrap">Ведёт через понятный flow</p>
                </div>
                <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
                  <div className="bg-[#6b2732] content-stretch flex items-center justify-center px-[4px] relative rounded-[26843500px] shrink-0 size-[24px]" data-name="Container">
                    <IconBackgroundImage3 />
                  </div>
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[#0a0a0a] text-[16px] whitespace-nowrap">Даёт структурированный текст</p>
                </div>
                <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
                  <div className="bg-[#6b2732] content-stretch flex items-center justify-center px-[4px] relative rounded-[26843500px] shrink-0 size-[24px]" data-name="Container">
                    <IconBackgroundImage3 />
                  </div>
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[#0a0a0a] text-[16px] whitespace-nowrap">Помогает развивать весь контент-процесс</p>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-name="Container">
                <div aria-hidden="true" className="absolute border-[rgba(10,10,10,0.1)] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
                <div className="content-stretch flex flex-col items-start pr-[206.475px] pt-[24.8px] relative w-full">
                  <div className="bg-[rgba(184,146,79,0.1)] content-stretch flex gap-[10px] items-center px-[16px] py-[12px] relative rounded-[16px] shrink-0" data-name="Container">
                    <BackgroundImage3>
                      <path d={svgPaths.p1d59db00} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    </BackgroundImage3>
                    <p className="font-['Inter:Medium',sans-serif] font-medium leading-[19.5px] not-italic relative shrink-0 text-[#6b2732] text-[13px] whitespace-nowrap">Попробуйте сейчас в Telegram</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[24px] shrink-0 w-[420px]" data-name="Container">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="h-[167px] relative w-[126px]" data-name="9fcb27b3-661c-4af0-8a56-26b3b214af6b 1">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgManuscripts} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Container">
            <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
              <ContainerBackgroundImage8 additionalClassNames="bg-[rgba(184,146,79,0.15)] rounded-[4px]">
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-none not-italic relative shrink-0 text-[#b8924f] text-[12px] tracking-[0.275px] uppercase whitespace-nowrap">Михаил б.</p>
              </ContainerBackgroundImage8>
            </div>
            <div className="font-['Inter:Italic',sans-serif] font-normal italic leading-[24px] relative shrink-0 text-[#0a0a0a] text-[16px] whitespace-nowrap">
              <p className="mb-0">{`"Рукописи не горят.`}</p>
              <p>{`Но зачем писать плохие?"`}</p>
            </div>
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#4a4a4a] text-[12px] whitespace-nowrap">— про качество контента</p>
          </div>
          <div className="absolute bg-[#6b2732] content-stretch flex items-center justify-center left-[364px] pl-[7.637px] pr-[7.638px] rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] size-[40px] top-[111px]" data-name="Container">
            <BackgroundImage9 additionalClassNames="h-[28px] shrink-0 w-[23px]">
              <img alt="" className="absolute inset-0 h-full w-full object-contain object-center" src={imgLight} />
            </BackgroundImage9>
          </div>
        </div>
      </div>
      <div className="relative z-0 md:absolute content-stretch flex flex-col gap-[24px] md:gap-[48px] items-center md:left-0 px-[64px] md:px-[160px] py-[48px] md:py-[80px] md:top-[3948px] w-full" data-name="Section">
        <FullBleedBg className="bg-[#f5efe1]" />
        <div className="content-stretch flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold items-center leading-[1.2] md:leading-[59.123px] not-italic px-0 relative shrink-0 text-[#0a0a0a] text-[24px] md:text-[54px] text-center tracking-[-1.3437px] w-full" data-name="Heading 2">
          <p className="relative shrink-0">Для тех, кто работает с контентом,</p>
          <p className="relative shrink-0">а не хочет страдать из-за него</p>
        </div>
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-name="Container">
          <div className="content-stretch flex gap-[24px] items-stretch justify-center flex-wrap relative shrink-0 w-full">
            <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] w-full min-h-0 flex-1 min-w-[280px] max-w-none basis-0" data-name="Container">
              <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-name="App">
                <div className="relative rounded-[16px] shrink-0 size-[100px]" data-name="ea1cda12-01ea-45c0-84e4-5c17df89a46e 1">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgBusinessman} />
                </div>
                <div className="bg-[#6b2732] content-stretch flex items-center justify-center px-[8px] relative rounded-[10px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 size-[32px]" data-name="Container">
                  <BackgroundImage3>
                    <path d={svgPaths.p1c647980} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    <path d={svgPaths.p13d22180} id="Vector_2" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </BackgroundImage3>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] flex-1 items-start not-italic relative shrink-0 w-full min-h-[114px]" data-name="App">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[30px] relative shrink-0 text-[#0a0a0a] text-[20px] tracking-[-0.5px] whitespace-nowrap">Владельцы бизнеса</p>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#4a4a4a] text-[15px] w-full max-w-[278px] min-[2560px]:max-w-none">Чтобы быстро получать статьи, тексты и экспертный контент без найма отдельной команды.</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] w-full min-h-0 flex-1 min-w-[280px] max-w-none basis-0" data-name="Container">
              <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-name="App">
                <BackgroundImage10>
                  <img alt="" className="absolute inset-0 h-full w-full object-cover object-center" src={imgContentManager} />
                </BackgroundImage10>
                <div className="bg-[#b8924f] content-stretch flex items-center justify-center px-[8px] relative rounded-[10px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 size-[32px]" data-name="Container">
                  <BackgroundImage3>
                    <path d="M8 13.3333H14" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    <path d={svgPaths.p2a19bb80} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </BackgroundImage3>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] flex-1 items-start not-italic relative shrink-0 w-full min-h-[114px]" data-name="App">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[30px] relative shrink-0 text-[#0a0a0a] text-[20px] tracking-[-0.5px] whitespace-nowrap">Контент-менеджеры</p>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#4a4a4a] text-[15px] w-full max-w-[235px] min-[2560px]:max-w-none">Чтобы ускорить производство материалов и сократить время на редактирование.</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] w-full min-h-0 flex-1 min-w-[280px] max-w-none basis-0" data-name="Container">
              <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-name="App">
                <div className="relative rounded-[16px] shrink-0 size-[100px]" data-name="5d408481-edf7-4317-8dd7-ead9b54f3d57 1">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgPr} />
                </div>
                <div className="bg-[#6b2732] content-stretch flex items-center justify-center px-[8px] relative rounded-[10px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 size-[32px]" data-name="Container">
                  <BackgroundImage3>
                    <path d={svgPaths.p3783f000} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    <path d={svgPaths.p2538080} id="Vector_2" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </BackgroundImage3>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] flex-1 items-start not-italic relative shrink-0 w-full min-h-[114px]" data-name="App">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[30px] relative shrink-0 text-[#0a0a0a] text-[20px] tracking-[-0.5px] whitespace-nowrap">PR-менеджеры</p>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#4a4a4a] text-[15px] w-full max-w-[284px] min-[2560px]:max-w-none">Чтобы быстрее собирать осмысленные тексты для публикаций и коммуникаций.</p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[24px] items-stretch justify-center flex-wrap relative shrink-0 w-full">
            <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] w-full min-h-0 flex-1 min-w-[280px] max-w-none basis-0" data-name="Container">
              <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-name="App">
                <BackgroundImage10>
                  <img alt="" className="absolute inset-0 h-full w-full object-cover object-center" src={imgSmm} />
                </BackgroundImage10>
                <div className="bg-[#b8924f] content-stretch flex items-center justify-center px-[8px] relative rounded-[10px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 size-[32px]" data-name="Container">
                  <BackgroundImage3>
                    <path d={svgPaths.pea6a680} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    <path d={svgPaths.p3155f180} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </BackgroundImage3>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] flex-1 items-start not-italic relative shrink-0 w-full min-h-[90px]" data-name="App">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[30px] relative shrink-0 text-[#0a0a0a] text-[20px] tracking-[-0.5px] whitespace-nowrap">Маркетологи и SMM</p>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#4a4a4a] text-[15px] w-full max-w-[285px] min-[2560px]:max-w-none">Чтобы не зависать на старте и регулярно выпускать контент.</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] w-full min-h-0 flex-1 min-w-[280px] max-w-none basis-0" data-name="Container">
              <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-name="App">
                <BackgroundImage10>
                  <img alt="" className="absolute inset-0 h-full w-full object-cover object-center" src={imgExpert} />
                </BackgroundImage10>
                <div className="bg-[#6b2732] content-stretch flex items-center justify-center px-[8px] relative rounded-[10px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 size-[32px]" data-name="Container">
                  <BackgroundImage3>
                    <path d={svgPaths.pa568080} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    <path d="M14.6667 6.66667V10.6667" id="Vector_2" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    <path d={svgPaths.p34e88d80} id="Vector_3" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </BackgroundImage3>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] flex-1 items-start not-italic relative shrink-0 w-full min-h-[90px]" data-name="App">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[30px] relative shrink-0 text-[#0a0a0a] text-[20px] tracking-[-0.5px] whitespace-nowrap">Эксперты и предприниматели</p>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#4a4a4a] text-[15px] w-full max-w-[280px] min-[2560px]:max-w-none">Чтобы превращать свои знания в статьи без мучений.</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] w-full min-h-0 flex-1 min-w-[280px] max-w-none basis-0" data-name="Container" style={{ backgroundImage: "linear-gradient(140.085deg, rgba(255, 255, 255, 0.5) 0%, rgba(254, 253, 252, 0.5) 14.286%, rgba(252, 251, 248, 0.5) 28.571%, rgba(251, 249, 245, 0.5) 42.857%, rgba(249, 247, 242, 0.5) 57.143%, rgba(248, 245, 239, 0.5) 71.429%, rgba(246, 243, 235, 0.5) 85.714%, rgba(245, 241, 232, 0.5) 100%)" }}>
              <div className="content-stretch flex items-end justify-between relative shrink-0 w-full max-w-[288.525px] min-[2560px]:max-w-none" data-name="App">
                <BackgroundImage10>
                  <img alt="" className="absolute inset-0 h-full w-full object-cover object-center" src={imgCreative} />
                </BackgroundImage10>
                <div className="bg-[#6b2732] content-stretch flex items-center justify-center px-[8px] relative rounded-[10px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 size-[32px]" data-name="Container">
                  <BackgroundImage3>
                    <path d={svgPaths.pa568080} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    <path d="M14.6667 6.66667V10.6667" id="Vector_2" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    <path d={svgPaths.p34e88d80} id="Vector_3" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </BackgroundImage3>
                </div>
              </div>
              <div className="absolute bg-[rgba(184,146,79,0.1)] blur-[40px] left-[264.26px] rounded-[26843500px] size-[128px] top-[-40px]" data-name="App" />
              <div className="content-stretch flex flex-col gap-[12px] flex-1 items-start not-italic relative shrink-0 w-full min-h-[90px]" data-name="App">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[30px] relative shrink-0 text-[#0a0a0a] text-[20px] tracking-[-0.5px] whitespace-nowrap">Креативные стратеги</p>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#4a4a4a] text-[15px] w-full max-w-[271px] min-[2560px]:max-w-none">Чтобы быстро материализовать идеи в структурированные концепции.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex gap-[8px] items-end px-[24px] py-[16px] relative rounded-[16px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0" data-name="Container">
          <BackgroundImage2>
            <path d={svgPaths.p25397b80} id="Vector" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
            <path d={svgPaths.p2c4f400} id="Vector_2" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
            <path d={svgPaths.p2241fff0} id="Vector_3" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
            <path d={svgPaths.pae3c380} id="Vector_4" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </BackgroundImage2>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#4a4a4a] text-[0px] text-[15px] text-center whitespace-nowrap">
            <span className="leading-[22.5px]">{`Уже `}</span>
            <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22.5px] text-[#0a0a0a]">работают с ContentZavod</span>
            <span className="leading-[22.5px]">{` и пишут без мучений`}</span>
          </p>
        </div>
      </div>
      <div className="relative z-0 md:absolute content-stretch flex flex-col gap-[24px] md:gap-[48px] items-center md:left-0 overflow-visible px-[64px] md:px-[160px] py-[48px] md:py-[80px] md:top-[5007px] w-full" data-name="Section">
        <FullBleedBg
          style={{ backgroundImage: "linear-gradient(rgb(250, 247, 240) 0%, rgb(251, 249, 243) 20%, rgb(252, 250, 246) 40%, rgb(253, 252, 249) 60%, rgb(254, 253, 252) 80%, rgb(255, 255, 255) 100%)" }}
        />
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-name="Container">
          <div className="relative shrink-0 w-full" data-name="Heading 2">
            <div className="flex flex-col items-center size-full">
              <div className="content-stretch flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold items-center leading-[59.123px] not-italic px-0 relative text-[#0a0a0a] text-[54px] text-center tracking-[-1.3437px] w-full max-w-full whitespace-normal md:whitespace-nowrap">
                <p className="relative shrink-0">Текст, который не хочется</p>
                <p className="relative shrink-0">переписывать с нуля</p>
              </div>
            </div>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#4a4a4a] text-[18px] text-center w-full max-w-[747px] mx-auto px-2">Сервис помогает получить материал с логикой, структурой и нормальным смыслом — не сырой AI-черновик, а текст, с которым реально можно работать.</p>
        </div>
        <div className="content-stretch flex min-w-0 flex-col xl:flex-row items-start justify-center gap-[24px] xl:gap-[32px] relative shrink-0 w-full" data-name="Container">
          <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[5px] items-start overflow-hidden p-8 md:p-10 relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-full min-w-0 flex-1" data-name="Container">
            <div className="content-stretch flex flex-col items-end relative shrink-0 w-full">
              <div className="bg-[rgba(184,146,79,0.1)] content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative rounded-[26843500px] shrink-0" data-name="Container">
                <IconBackgroundImage1 />
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#b8924f] text-[12px] tracking-[0.3px] uppercase whitespace-nowrap">Готовая статья</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start py-[20px] md:py-[24px] relative shrink-0 w-full min-w-0" data-name="Article">
              <div className="content-stretch flex flex-col gap-[12px] items-start pb-[16px] relative shrink-0 w-full min-w-0 px-0.5" data-name="Header">
                <div aria-hidden="true" className="absolute border-[rgba(10,10,10,0.1)] border-b-[0.8px] border-solid inset-0 pointer-events-none" />
                <div className="bg-[rgba(107,39,50,0.1)] content-stretch flex min-w-0 max-w-full items-center justify-center px-[16px] py-[10px] relative rounded-[10px] shrink" data-name="Container">
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[19.5px] not-italic relative min-w-0 text-[#6b2732] text-[13px] text-center break-words">Контент-маркетинг</p>
                </div>
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[38.4px] not-italic relative shrink-0 text-[#0a0a0a] text-[32px] tracking-[-0.8px] w-full max-w-full break-words [overflow-wrap:anywhere]">Как малому бизнесу вести контент без перегрузки команды</p>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[27.2px] not-italic relative shrink-0 text-[#4a4a4a] text-[16px] w-full min-w-0 max-w-full break-words [overflow-wrap:anywhere]">Регулярные публикации и присутствие в социальных сетях важны для роста, но не каждая компания может выделить на это отдельных людей. Разбираемся, как организовать работу с контентом эффективно.</p>
              </div>
              <SectionBackgroundImage text="Почему малому бизнесу нужен контент" text1="Контент помогает объяснить клиентам, чем вы занимаетесь, показать экспертизу и оставаться в поле зрения аудитории. Это не обязательно большие кампании — даже простые статьи или посты работают, если в них есть польза." />
              <div className="content-stretch flex min-w-0 flex-col gap-[12px] items-start not-italic relative shrink-0 w-full" data-name="Section">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[33px] relative shrink-0 text-[#0a0a0a] text-[20px] tracking-[-0.55px] w-full break-words [overflow-wrap:anywhere]">Главная проблема: нет времени и ресурсов</p>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[27.2px] relative shrink-0 text-[#4a4a4a] text-[16px] w-full min-w-0 max-w-full break-words [overflow-wrap:anywhere]">Владельцы малого бизнеса обычно делают всё сами или работают с небольшой командой. Писать статьи вручную долго, нанимать отдельного человека — дорого. В итоге контент откладывается или выходит нерегулярно.</p>
              </div>
              <SectionBackgroundImage text="Как решить: автоматизация с сохранением смысла" text1="Инструменты на базе AI могут взять на себя создание черновиков. Главное — выбрать сервис, который задаёт правильные вопросы и помогает структурировать мысли, а не просто генерирует шаблонный текст." />
              <div className="content-stretch flex min-w-0 flex-col items-start pt-[16px] relative shrink-0 w-full" data-name="Container">
                <div aria-hidden="true" className="absolute border-[rgba(10,10,10,0.1)] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
                <p className="font-['Inter:Italic',sans-serif] font-normal italic leading-[21px] relative shrink-0 text-[#4a4a4a] text-[14px] w-full min-w-0 max-w-full break-words [overflow-wrap:anywhere]">Статья создана через ContentZavod AI | R4W на основе ответов на вопросы о теме, аудитории и задаче материала.</p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full min-w-0 xl:flex-1 xl:max-w-none" data-name="Container">
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
              <div className="h-[21px] relative shrink-0 w-[339.738px]" data-name="App">
                <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-0 not-italic text-[#4a4a4a] text-[14px] top-[-1.2px] tracking-[0.35px] uppercase whitespace-nowrap">Что вы получаете</p>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
                <BackgroundImage11>
                  <BackgroundImage6 additionalClassNames="bg-[rgba(107,39,50,0.1)] rounded-[14px]">
                    <BackgroundImage2>
                      <path d="M10 5.83333V17.5" id="Vector" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                      <path d={svgPaths.p25713000} id="Vector_2" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                    </BackgroundImage2>
                  </BackgroundImage6>
                  <div className="h-[70px] relative shrink-0" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] h-full items-start not-italic relative">
                      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#0a0a0a] text-[16px] whitespace-nowrap">Структура</p>
                      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] relative shrink-0 text-[#4a4a4a] text-[14px] w-[242px]">Логичные разделы и понятная последовательность</p>
                    </div>
                  </div>
                </BackgroundImage11>
                <BackgroundImage11>
                  <BackgroundImage6 additionalClassNames="bg-[rgba(184,146,79,0.1)] rounded-[14px]">
                    <BackgroundImage5>
                      <g clipPath="url(#clip0_1_1081)" id="Icon">
                        <path d={svgPaths.p14d24500} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                        <path d={svgPaths.p240d7000} id="Vector_2" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                        <path d={svgPaths.p25499600} id="Vector_3" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                      </g>
                      <defs>
                        <clipPath id="clip0_1_1081">
                          <rect fill="white" height="20" width="20" />
                        </clipPath>
                      </defs>
                    </BackgroundImage5>
                  </BackgroundImage6>
                  <div className="h-[70px] relative shrink-0 w-[242.137px]" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start not-italic relative size-full">
                      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#0a0a0a] text-[16px] whitespace-nowrap">Логика</p>
                      <div className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] relative shrink-0 text-[#4a4a4a] text-[14px] w-[242px] whitespace-pre-wrap">
                        <p className="mb-0">{`Связные мысли без воды `}</p>
                        <p>и повторений</p>
                      </div>
                    </div>
                  </div>
                </BackgroundImage11>
                <BackgroundImage11>
                  <BackgroundImage6 additionalClassNames="bg-[rgba(107,39,50,0.1)] rounded-[14px]">
                    <BackgroundImage2>
                      <path d={svgPaths.p1f5dba00} id="Vector" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                      <path d={svgPaths.p17f7d000} id="Vector_2" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                      <path d={svgPaths.p42d6b00} id="Vector_3" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                    </BackgroundImage2>
                  </BackgroundImage6>
                  <ContainerBackgroundImage1 text="Минимум воды" text1="Конкретика вместо общих фраз" />
                </BackgroundImage11>
                <BackgroundImage11>
                  <BackgroundImage6 additionalClassNames="bg-[rgba(184,146,79,0.1)] rounded-[14px]">
                    <BackgroundImage5>
                      <g clipPath="url(#clip0_1_1063)" id="Icon">
                        <path d="M5.83333 8.33333V18.3333" id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                        <path d={svgPaths.p24636980} id="Vector_2" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                      </g>
                      <defs>
                        <clipPath id="clip0_1_1063">
                          <rect fill="white" height="20" width="20" />
                        </clipPath>
                      </defs>
                    </BackgroundImage5>
                  </BackgroundImage6>
                  <ContainerBackgroundImage1 text="Можно использовать сразу" text1="Или быстро адаптировать под стиль" />
                </BackgroundImage11>
              </div>
            </div>
            <div className="relative rounded-[24px] shadow-[0px_16px_48px_0px_rgba(107,39,50,0.25)] shrink-0 w-full" data-name="Container" style={{ backgroundImage: "linear-gradient(161.756deg, rgb(107, 39, 50) 0%, rgb(103, 38, 49) 11.111%, rgb(100, 37, 47) 22.222%, rgb(96, 36, 46) 33.333%, rgb(92, 36, 45) 44.444%, rgb(88, 35, 43) 55.556%, rgb(85, 34, 42) 66.667%, rgb(81, 33, 41) 77.778%, rgb(78, 32, 39) 88.889%, rgb(74, 31, 38) 100%)" }}>
              <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex gap-[16px] items-center pr-[23px] relative w-full">
                  <div className="h-[119px] relative shrink-0 w-[124px]" data-name="Gemini_Generated_Image_8213qr8213qr8213 1">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img alt="" className="absolute inset-0 h-full w-full object-cover object-center" src={imgApproved} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[208.538px]" data-name="Container">
                    <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0" data-name="Container">
                      <BackgroundImage5>
                        <g clipPath="url(#clip0_1_1008)" id="Icon">
                          <path d={svgPaths.p14d24500} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                          <path d={svgPaths.p3e012060} id="Vector_2" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                        </g>
                        <defs>
                          <clipPath id="clip0_1_1008">
                            <rect fill="white" height="20" width="20" />
                          </clipPath>
                        </defs>
                      </BackgroundImage5>
                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[19.5px] not-italic relative shrink-0 text-[#b8924f] text-[13px] tracking-[0.325px] whitespace-nowrap">СОГЛАСОВАНО</p>
                    </div>
                    <div className="font-['Inter:Italic',sans-serif] font-normal italic leading-[21px] relative shrink-0 text-[#faf7f0] text-[15px] whitespace-nowrap">
                      <p className="mb-0">{`"Ничего лишнего. Логично.`}</p>
                      <p>{`Можно публиковать."`}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#0a0a0a] relative rounded-[14px] shrink-0 w-full" data-name="Button">
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex gap-[8px] items-center justify-center pl-[69.513px] pr-[69.525px] py-[16px] relative w-full">
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[22.5px] not-italic relative shrink-0 text-[#faf7f0] text-[15px] text-center whitespace-nowrap">Попробовать бесплатно</p>
                  <IconBackgroundImage />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative z-0 md:absolute content-stretch flex flex-col gap-[24px] md:gap-[48px] items-center md:left-0 px-[64px] md:px-[160px] pt-[24px] pb-[48px] md:pt-[40px] md:pb-[80px] md:top-[6500px] w-full" data-name="Section">
        <FullBleedBg className="bg-[#f5efe1]" />
        <div className="content-stretch flex flex-col gap-[24px] items-center not-italic relative shrink-0 text-center w-full" data-name="Container">
          <div className="content-stretch flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold items-center leading-[1.2] md:leading-[59.123px] relative shrink-0 text-[#0a0a0a] text-[24px] md:text-[54px] tracking-[-1.3437px] w-full" data-name="Heading 2">
            <p className="min-w-full relative shrink-0 w-[min-content]">Сейчас — удобный AI-бот.</p>
            <p className="relative shrink-0 w-full max-w-[825px] px-2">Дальше — полноценная контент-платформа.</p>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[28.8px] relative shrink-0 text-[#4a4a4a] text-[18px] w-full max-w-[704px] mx-auto px-2">Сегодня сервис помогает быстро создавать статьи через простой сценарий вопросов и ответов. Следующий этап — веб-сервис, который закроет весь путь от идеи до публикации.</p>
        </div>
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-name="Container">
          <div className="content-stretch flex gap-[24px] items-stretch justify-center flex-wrap relative shrink-0 w-full">
            <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-full min-w-0 flex-1 basis-0" data-name="Container">
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full max-w-[486px]">
                <AppBackgroundImage2>
                  <IconBackgroundImage6>
                    <path d={svgPaths.p294c6200} id="Vector" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
                    <path d="M10.5 21H17.5" id="Vector_2" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
                    <path d="M11.6667 25.6667H16.3333" id="Vector_3" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
                  </IconBackgroundImage6>
                </AppBackgroundImage2>
                <AppBackgroundImageAndText text="в процессе" />
              </div>
              <AppBackgroundImage text="Генерация идей" text1="Темы, заходы и контент-углы под вашу задачу." />
              <div className="content-stretch flex gap-[8px] h-[4px] items-center relative shrink-0" data-name="App">
                <div className="bg-[rgba(107,39,50,0.2)] h-[4px] rounded-[26843500px] shrink-0 w-[48px]" data-name="Container" />
                <div className="bg-[rgba(107,39,50,0.1)] h-[4px] rounded-[26843500px] shrink-0 w-[32px]" data-name="Container" />
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-full min-w-0 flex-1 basis-0" data-name="Container">
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                <div className="content-stretch flex items-center justify-center px-[14px] relative rounded-[16px] shrink-0 size-[56px]" data-name="App" style={{ backgroundImage: "linear-gradient(135deg, rgba(184, 146, 79, 0.1) 0%, rgba(184, 146, 79, 0.05) 100%)" }}>
                  <IconBackgroundImage6>
                    <path d={svgPaths.p351649f0} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
                    <path d={svgPaths.p3dff3850} id="Vector_2" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
                    <path d={svgPaths.p177a6d80} id="Vector_3" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
                    <path d={svgPaths.p86b7780} id="Vector_4" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
                  </IconBackgroundImage6>
                </div>
                <AppBackgroundImageAndText1 text="планирование" />
              </div>
              <AppBackgroundImage text="Контент-планы" text1="Помощь в системной работе с публикациями." />
              <div className="content-stretch flex gap-[8px] h-[4px] items-center relative shrink-0" data-name="App">
                <div className="bg-[rgba(184,146,79,0.2)] h-[4px] rounded-[26843500px] shrink-0 w-[48px]" data-name="Container" />
                <div className="bg-[rgba(184,146,79,0.1)] h-[4px] rounded-[26843500px] shrink-0 w-[32px]" data-name="Container" />
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[24px] items-stretch justify-center flex-wrap relative shrink-0 w-full">
            <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-full min-w-0 flex-1 basis-0" data-name="Container">
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                <AppBackgroundImage2>
                  <IconBackgroundImage6>
                    <path d="M9.33333 2.33333V7" id="Vector" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
                    <path d="M18.6667 2.33333V7" id="Vector_2" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
                    <path d={svgPaths.p57f3600} id="Vector_3" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
                    <path d="M3.5 11.6667H24.5" id="Vector_4" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
                  </IconBackgroundImage6>
                </AppBackgroundImage2>
                <AppBackgroundImageAndText1 text="планирование" />
              </div>
              <AppBackgroundImage text="Календарь" text1="Наглядное планирование контента по датам и форматам." />
              <div className="content-stretch flex gap-[8px] h-[4px] items-center relative shrink-0" data-name="App">
                <div className="bg-[rgba(107,39,50,0.2)] h-[4px] rounded-[26843500px] shrink-0 w-[48px]" data-name="Container" />
                <div className="bg-[rgba(107,39,50,0.1)] h-[4px] rounded-[26843500px] shrink-0 w-[32px]" data-name="Container" />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-full min-w-0 flex-1 basis-0" data-name="Container" style={{ backgroundImage: "linear-gradient(155.197deg, rgba(255, 255, 255, 0.5) 0%, rgba(254, 253, 252, 0.5) 14.286%, rgba(252, 251, 248, 0.5) 28.571%, rgba(251, 249, 245, 0.5) 42.857%, rgba(249, 247, 242, 0.5) 57.143%, rgba(248, 245, 239, 0.5) 71.429%, rgba(246, 243, 235, 0.5) 85.714%, rgba(245, 241, 232, 0.5) 100%)" }}>
              <div className="absolute bg-[rgba(184,146,79,0.1)] blur-[64px] right-[-0.2px] rounded-[26843500px] size-[160px] top-0" data-name="App" />
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full max-w-[474.8px] min-[2560px]:max-w-none">
                <AppBackgroundImage3 additionalClassNames="px-[14px] size-[56px]">
                  <IconBackgroundImage6>
                    <path d={svgPaths.p23b62300} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
                    <path d="M3.5 10.5H24.5" id="Vector_2" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
                    <path d="M10.5 24.5V10.5" id="Vector_3" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
                  </IconBackgroundImage6>
                </AppBackgroundImage3>
                <div className="min-[2560px]:hidden bg-[#6b2732] content-stretch flex items-center justify-center px-[16px] py-[12px] relative rounded-[26843500px] shrink-0" data-name="App">
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-none not-italic relative shrink-0 text-[#faf7f0] text-[11px] tracking-[0.275px] uppercase whitespace-nowrap">Скоро</p>
                </div>
                <div className="hidden min-[2560px]:block">
                  <AppBackgroundImageAndText1 text="скоро" />
                </div>
              </div>
              <AppBackgroundImage text="Веб-интерфейс" text1="Единое удобное пространство для работы с контентом." />
              <div className="content-stretch flex gap-[8px] h-[4px] items-center relative shrink-0" data-name="App">
                <div className="bg-[rgba(107,39,50,0.3)] h-[4px] rounded-[26843500px] shrink-0 w-[64px]" data-name="Container" />
                <div className="bg-[rgba(107,39,50,0.15)] h-[4px] rounded-[26843500px] shrink-0 w-[40px]" data-name="Container" />
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[10px] h-[258px] items-start overflow-clip p-[2px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-[552px] max-w-full mx-auto" data-name="Container">
          <div className="absolute h-[111px] left-[33.6px] top-[33.6px] w-[452.8px]" data-name="Container">
            <div className="absolute content-stretch flex flex-col gap-[8px] h-[111px] items-start left-[120px] top-0 w-[332.8px]" data-name="Container">
              <div className="content-stretch flex h-[24.5px] items-center relative shrink-0 w-full" data-name="Container">
                <ContainerBackgroundImage8 additionalClassNames="bg-[rgba(107,39,50,0.1)] rounded-[10px]">
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-none not-italic relative shrink-0 text-[#6b2732] text-[11px] tracking-[0.275px] uppercase whitespace-nowrap">Стратегия</p>
                </ContainerBackgroundImage8>
              </div>
              <div className="font-['Inter:Medium',sans-serif] font-medium leading-[25.5px] not-italic relative shrink-0 text-[#0a0a0a] text-[17px] whitespace-nowrap">
                <p className="mb-0">{`"Веду контент-календарь,`}</p>
                <p>{`как главы романа."`}</p>
              </div>
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] not-italic relative shrink-0 text-[#4a4a4a] text-[13px] whitespace-nowrap">— про системный подход</p>
            </div>
          </div>
          <div className="absolute h-[254px] left-0 top-[4px] w-[229px]" data-name="Gemini_Generated_Image_c3onmtc3onmtc3on 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute inset-0 h-full w-full object-cover object-center" src={imgStrategy} />
            </div>
          </div>
          <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[8px] h-[55px] items-start left-1/2 pt-[24.8px] top-[169px] w-[504px]" data-name="Container">
            <div aria-hidden="true" className="absolute border-[rgba(10,10,10,0.1)] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
            <ContainerBackgroundImage5 additionalClassNames="h-[8px]">
              <div className="bg-white flex-[107.2_0_0] h-[8px] min-h-px min-w-px rounded-[26843500px]" data-name="Container" />
              <div className="bg-[#edd2a2] flex-[107.2_0_0] h-[8px] min-h-px min-w-px rounded-[26843500px]" data-name="Container" />
              <div className="bg-[rgba(74,74,74,0.2)] flex-[107.2_0_0] h-[8px] min-h-px min-w-px rounded-[26843500px]" data-name="Container" />
              <div className="bg-[rgba(74,74,74,0.1)] flex-[107.2_0_0] h-[8px] min-h-px min-w-px rounded-[26843500px]" data-name="Container" />
            </ContainerBackgroundImage5>
            <ContainerBackgroundImage5 additionalClassNames="h-[15px]">
              <BackgroundImage12>
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[15px] not-italic relative shrink-0 text-[10px] text-white tracking-[0.25px] uppercase whitespace-nowrap">Сейчас</p>
              </BackgroundImage12>
              <BackgroundImage12>
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[15px] not-italic relative shrink-0 text-[#edd2a2] text-[10px] tracking-[0.25px] uppercase whitespace-nowrap">в работе</p>
              </BackgroundImage12>
              <BackgroundImage13>
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[15px] not-italic relative shrink-0 text-[#4a4a4a] text-[10px] tracking-[0.25px] uppercase whitespace-nowrap">Версия 2 2026</p>
              </BackgroundImage13>
              <BackgroundImage13>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#4a4a4a] text-[10px] tracking-[0.25px] uppercase whitespace-nowrap">версия 3 2026</p>
              </BackgroundImage13>
            </ContainerBackgroundImage5>
          </div>
        </div>
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[22.5px] not-italic relative shrink-0 text-[#4a4a4a] text-[15px] text-center whitespace-nowrap">Начните пользоваться сейчас — и получите доступ ко всем обновлениям автоматически</p>
      </div>
      <div className="relative z-0 md:absolute content-stretch flex flex-col gap-[24px] md:gap-[48px] items-center md:left-0 px-[64px] md:px-[160px] py-[48px] md:py-[80px] md:top-[9855px] w-full" data-name="Section">
        <FullBleedBg className="bg-[#f5efe1]" />
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.2] md:leading-[52.554px] not-italic relative shrink-0 text-[#0a0a0a] text-[24px] md:text-[54px] text-center tracking-[-1.1944px]">Частые вопросы</p>
        <div className="content-stretch flex flex-col gap-[16px] items-stretch relative shrink-0 w-full" data-name="Container">
          <FaqAccordionItem question="Это просто ещё один AI-бот?" answer="Нет. Это AI-помощник с продуманным сценарием, который ведёт вас через структурированный процесс создания текста. Вместо того, чтобы гадать, какой промпт написать, вы просто отвечаете на вопросы — а сервис формирует логичный, структурированный материал." />
          <FaqAccordionItem question="Нужно ли уметь писать промпты?" answer="Нет. Сервис сам ведёт диалог: вы отвечаете на вопросы по сценарию, а не составляете промпты. Это снижает порог входа и помогает получить предсказуемый результат." />
          <FaqAccordionItem question="Подойдёт ли это для бизнеса?" answer="Да. Удобно владельцам бизнеса, маркетингу, PR и экспертам, которым нужны регулярные осмысленные материалы без отдельной команды копирайтеров." />
          <FaqAccordionItem question="Можно ли использовать текст без правок?" answer="Часто текст уже близок к публикации. При необходимости правки обычно небольшие — вы подстраиваете тон и детали под бренд и задачу." />
          <FaqAccordionItem question="Это только Telegram-бот?" answer="Сейчас основной сценарий доступен в Telegram. Веб-интерфейс и единое рабочее пространство находятся в разработке и будут доступны в том же продукте." />
        </div>
      </div>
      <div className="relative z-0 md:absolute content-stretch flex flex-col h-auto items-start md:left-0 py-[32px] md:py-[48px] px-[64px] md:px-[160px] md:top-[11671px] w-full" data-name="Footer">
        <FullBleedBg className="bg-[#f5efe1]" />
        <div aria-hidden="true" className="absolute border-[rgba(10,10,10,0.1)] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
        <ContainerBackgroundImage4 additionalClassNames="h-[52px]">
          <div className="h-[52px] relative shrink-0 w-[192.1px]" data-name="Container">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
              <div className="h-[27px] relative shrink-0 w-full" data-name="Container">
                <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[27px] left-0 not-italic text-[#0a0a0a] text-[18px] top-[-1.2px] whitespace-nowrap">ContentZavod AI | R4W</p>
              </div>
              <div className="h-[21px] relative shrink-0 w-full" data-name="Container">
                <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#4a4a4a] text-[14px] top-[-1.2px] whitespace-nowrap">Пиши с кайфом</p>
              </div>
            </div>
          </div>
          <BackgroundImage8 additionalClassNames="h-[21px] w-[339.025px]">
            <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#4a4a4a] text-[14px] top-[-1.2px] whitespace-nowrap">© 2026 ContentZavod. Умный контент без промптов.</p>
          </BackgroundImage8>
        </ContainerBackgroundImage4>
      </div>
      <div className="relative z-0 md:absolute inset-x-0 md:left-0 md:right-0 overflow-visible md:top-[7897px] w-full max-w-none box-border" data-name="Section">
        <FullBleedBg className="bg-transparent" />
        <div className="content-stretch flex flex-col gap-[24px] md:gap-[48px] items-center px-[64px] md:px-[160px] py-[48px] md:py-[80px] overflow-hidden rounded-[32px] md:rounded-[64px] w-full relative z-0 box-border">
        <div className="content-stretch flex flex-col gap-[12px] md:gap-[16px] items-center not-italic relative shrink-0 text-center w-full min-w-0 px-0" data-name="Container">
          <div className="content-stretch flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold items-center leading-[1.2] md:leading-[52.554px] relative shrink-0 text-[#0a0a0a] text-[24px] md:text-[54px] tracking-[-1.1944px] w-full min-w-0">
            <p className="relative shrink-0 w-full">Скоро — весь контент-процесс</p>
            <p className="relative shrink-0 w-full">в одном интерфейсе</p>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[28.8px] relative shrink-0 text-[#4a4a4a] text-[18px] w-full max-w-[min(515px,100%)] mx-auto">Идеи, статьи, контент-планы и календарь публикаций — в одном удобном пространстве</p>
        </div>
        <div className="content-stretch flex flex-col lg:flex-row lg:items-end lg:justify-between items-center justify-center gap-[24px] md:gap-[32px] flex-wrap relative shrink-0 w-full min-w-0" data-name="Container">
          <div className="flex w-full min-w-0 flex-1 justify-center lg:justify-start">
          <div className="bg-white h-[533.213px] relative rounded-[24px] shrink-0 w-full max-w-[727.463px]" data-name="Container">
            <div className="overflow-clip relative rounded-[inherit] size-full">
              <div className="absolute content-stretch flex gap-[24px] h-[53.3px] items-center left-[1.6px] pb-[0.8px] px-[16px] top-[1.6px] w-[724.263px]" data-name="Container" style={{ backgroundImage: "linear-gradient(90deg, rgb(245, 241, 232) 0%, rgb(246, 243, 235) 14.286%, rgb(248, 245, 239) 28.571%, rgb(249, 247, 242) 42.857%, rgb(251, 249, 245) 57.143%, rgb(252, 251, 248) 71.429%, rgb(254, 253, 252) 85.714%, rgb(255, 255, 255) 100%)" }}>
                <div aria-hidden="true" className="absolute border-[rgba(10,10,10,0.1)] border-b-[0.8px] border-solid inset-0 pointer-events-none" />
                <div className="h-[12px] relative shrink-0 w-[48px]" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6px] items-start relative size-full">
                    <div className="bg-[#ff5f57] rounded-[26843500px] shrink-0 size-[12px]" data-name="Container" />
                    <div className="bg-[#ffbd2e] rounded-[26843500px] shrink-0 size-[12px]" data-name="Container" />
                    <div className="bg-[#28ca42] rounded-[26843500px] shrink-0 size-[12px]" data-name="Container" />
                  </div>
                </div>
                <div className="bg-white flex-[620.263_0_0] h-[28.5px] min-h-px min-w-px relative rounded-[10px]" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                    <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-[12px] not-italic text-[#4a4a4a] text-[11px] top-[5.8px] whitespace-nowrap">contentzavod.ai/workspace</p>
                  </div>
                </div>
              </div>
              <div className="absolute content-stretch flex flex-col h-[444.913px] items-start left-[1.6px] pt-[24px] px-[24px] top-[54.9px] w-[724.263px]" data-name="Container" style={{ backgroundImage: "linear-gradient(148.438deg, rgb(255, 255, 255) 0%, rgb(254, 253, 252) 20%, rgb(253, 252, 249) 40%, rgb(252, 250, 246) 60%, rgb(251, 249, 243) 80%, rgb(250, 247, 240) 100%)" }}>
                <div className="h-[396.913px] relative shrink-0 w-full" data-name="Container">
                  <div className="absolute h-[396.913px] left-0 top-0 w-[157.063px]" data-name="Container">
                    <div className="absolute bg-[#0a0a0a] content-stretch flex h-[32px] items-center left-0 pl-[12px] rounded-[10px] top-0 w-[157.063px]" data-name="Container">
                      <div className="bg-[#b8924f] rounded-[26843500px] shrink-0 size-[12px]" data-name="Container" />
                    </div>
                    <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid h-[28px] left-0 rounded-[10px] top-[40px] w-[157.063px]" data-name="Container" />
                    <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid h-[28px] left-0 rounded-[10px] top-[76px] w-[157.063px]" data-name="Container" />
                    <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid h-[28px] left-0 rounded-[10px] top-[112px] w-[157.063px]" data-name="Container" />
                    <div className="absolute bg-[rgba(10,10,10,0.1)] h-px left-0 top-[156px] w-[157.063px]" data-name="Container" />
                    <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid h-[24px] left-0 rounded-[10px] top-[165px] w-[157.063px]" data-name="Container" />
                  </div>
                  <div className="absolute content-stretch flex flex-col gap-[16px] h-[396.913px] items-start left-[173.06px] top-0 w-[503.2px]" data-name="Container">
                    <ContainerBackgroundImage4 additionalClassNames="h-[32px]">
                      <div className="bg-[rgba(10,10,10,0.8)] h-[24px] rounded-[4px] shrink-0 w-[128px]" data-name="Container" />
                      <div className="bg-[#b8924f] h-[32px] rounded-[10px] shrink-0 w-[96px]" data-name="Container" />
                    </ContainerBackgroundImage4>
                    <div className="bg-white h-[265.313px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
                      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
                      <div className="content-stretch flex flex-col gap-[12px] items-start pb-[0.8px] pt-[16.8px] px-[16.8px] relative size-full">
                        <div className="h-[23px] relative shrink-0 w-full" data-name="Container">
                          <div className="absolute h-[23px] left-0 top-0 w-[60.225px]" data-name="Container">
                            <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[30.46px] not-italic text-[#4a4a4a] text-[10px] text-center top-[3.8px] whitespace-nowrap">Пн</p>
                          </div>
                          <div className="absolute h-[23px] left-[68.22px] top-0 w-[60.225px]" data-name="Container">
                            <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[29.94px] not-italic text-[#4a4a4a] text-[10px] text-center top-[3.8px] whitespace-nowrap">Вт</p>
                          </div>
                          <div className="absolute h-[23px] left-[136.45px] top-0 w-[60.225px]" data-name="Container">
                            <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[29.99px] not-italic text-[#4a4a4a] text-[10px] text-center top-[3.8px] whitespace-nowrap">Ср</p>
                          </div>
                          <div className="absolute h-[23px] left-[204.68px] top-0 w-[60.237px]" data-name="Container">
                            <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[31.01px] not-italic text-[#4a4a4a] text-[10px] text-center top-[3.8px] whitespace-nowrap">Чт</p>
                          </div>
                          <div className="absolute h-[23px] left-[272.91px] top-0 w-[60.225px]" data-name="Container">
                            <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[30.78px] not-italic text-[#4a4a4a] text-[10px] text-center top-[3.8px] whitespace-nowrap">Пт</p>
                          </div>
                          <div className="absolute h-[23px] left-[341.14px] top-0 w-[60.225px]" data-name="Container">
                            <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[30.04px] not-italic text-[#4a4a4a] text-[10px] text-center top-[3.8px] whitespace-nowrap">Сб</p>
                          </div>
                          <div className="absolute h-[23px] left-[409.36px] top-0 w-[60.225px]" data-name="Container">
                            <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[30.24px] not-italic text-[#4a4a4a] text-[10px] text-center top-[3.8px] whitespace-nowrap">Вс</p>
                          </div>
                        </div>
                        <div className="h-[196.713px] relative shrink-0 w-full" data-name="Container">
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-0 rounded-[10px] size-[60.225px] top-0" data-name="Container" />
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-[68.22px] rounded-[10px] size-[60.225px] top-0" data-name="Container" />
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-[136.45px] rounded-[10px] size-[60.225px] top-0" data-name="Container" />
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-[204.68px] rounded-[10px] size-[60.237px] top-0" data-name="Container" />
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-[272.91px] rounded-[10px] size-[60.225px] top-0" data-name="Container" />
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-[341.14px] rounded-[10px] size-[60.225px] top-0" data-name="Container" />
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-[409.36px] rounded-[10px] size-[60.225px] top-0" data-name="Container" />
                          <div className="absolute bg-[#6b2732] content-stretch flex flex-col items-start left-0 p-[0.8px] rounded-[10px] size-[60.225px] top-[68.24px]" data-name="Container">
                            <div aria-hidden="true" className="absolute border-[#6b2732] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[10px]" />
                            <div className="h-[58.625px] relative shrink-0 w-full" data-name="Container">
                              <div className="flex flex-row items-center justify-center size-full">
                                <div className="content-stretch flex items-center justify-center pl-[23.313px] pr-[23.312px] relative size-full">
                                  <IconBackgroundImage7>
                                    <path d="M4 1V3" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M8 1V3" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d={svgPaths.p333d5300} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M1.5 5H10.5" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
                                  </IconBackgroundImage7>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-[68.22px] rounded-[10px] size-[60.225px] top-[68.24px]" data-name="Container" />
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-[136.45px] rounded-[10px] size-[60.225px] top-[68.24px]" data-name="Container" />
                          <div className="absolute bg-[rgba(184,146,79,0.2)] border-[0.8px] border-[rgba(184,146,79,0.4)] border-solid left-[204.68px] rounded-[10px] size-[60.237px] top-[68.24px]" data-name="Container" />
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-[272.91px] rounded-[10px] size-[60.225px] top-[68.24px]" data-name="Container" />
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-[341.14px] rounded-[10px] size-[60.225px] top-[68.24px]" data-name="Container" />
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-[409.36px] rounded-[10px] size-[60.225px] top-[68.24px]" data-name="Container" />
                          <div className="absolute bg-[rgba(184,146,79,0.2)] border-[0.8px] border-[rgba(184,146,79,0.4)] border-solid left-0 rounded-[10px] size-[60.225px] top-[136.48px]" data-name="Container" />
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-[68.22px] rounded-[10px] size-[60.225px] top-[136.48px]" data-name="Container" />
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-[136.45px] rounded-[10px] size-[60.225px] top-[136.48px]" data-name="Container" />
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-[204.68px] rounded-[10px] size-[60.237px] top-[136.48px]" data-name="Container" />
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-[272.91px] rounded-[10px] size-[60.225px] top-[136.48px]" data-name="Container" />
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-[341.14px] rounded-[10px] size-[60.225px] top-[136.48px]" data-name="Container" />
                          <div className="absolute bg-white border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid left-[409.36px] rounded-[10px] size-[60.225px] top-[136.48px]" data-name="Container" />
                        </div>
                      </div>
                    </div>
                    <div className="h-[67.6px] relative shrink-0 w-full" data-name="Container">
                      <div className="absolute bg-white content-stretch flex flex-col gap-[8px] h-[67.6px] items-start left-0 pb-[0.8px] pt-[12.8px] px-[12.8px] rounded-[14px] top-0 w-[245.6px]" data-name="Container">
                        <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
                        <div className="content-stretch flex gap-[8px] h-[12px] items-center relative shrink-0 w-full" data-name="Container">
                          <IconBackgroundImage7>
                            <path d={svgPaths.p257d040} id="Vector" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" />
                            <path d={svgPaths.p1f255100} id="Vector_2" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" />
                          </IconBackgroundImage7>
                          <div className="bg-[rgba(10,10,10,0.2)] h-[12px] rounded-[4px] shrink-0 w-[80px]" data-name="Container" />
                        </div>
                        <div className="h-[22px] relative shrink-0 w-full" data-name="Container">
                          <div className="absolute bg-[rgba(10,10,10,0.1)] h-[8px] left-0 rounded-[4px] top-0 w-[220px]" data-name="Container" />
                          <div className="absolute bg-[rgba(10,10,10,0.1)] h-[8px] left-0 rounded-[4px] top-[14px] w-[176px]" data-name="Container" />
                        </div>
                      </div>
                      <div className="absolute bg-white content-stretch flex flex-col gap-[8px] h-[67.6px] items-start left-[257.6px] pb-[0.8px] pt-[12.8px] px-[12.8px] rounded-[14px] top-0 w-[245.6px]" data-name="Container">
                        <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
                        <div className="content-stretch flex gap-[8px] h-[12px] items-center relative shrink-0 w-full" data-name="Container">
                          <IconBackgroundImage7>
                            <path d={svgPaths.p304dab80} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M4.5 9H7.5" id="Vector_2" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M5 11H7" id="Vector_3" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" />
                          </IconBackgroundImage7>
                          <div className="bg-[rgba(10,10,10,0.2)] h-[12px] rounded-[4px] shrink-0 w-[64px]" data-name="Container" />
                        </div>
                        <div className="h-[22px] relative shrink-0 w-full" data-name="Container">
                          <div className="absolute bg-[rgba(10,10,10,0.1)] h-[8px] left-0 rounded-[4px] top-0 w-[220px]" data-name="Container" />
                          <div className="absolute bg-[rgba(10,10,10,0.1)] h-[8px] left-0 rounded-[4px] top-[14px] w-[165px]" data-name="Container" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white content-stretch flex h-[31.8px] items-center left-[1.6px] pl-[16px] pt-[0.8px] top-[499.81px] w-[724.263px]" data-name="Container">
                <div aria-hidden="true" className="absolute border-[rgba(10,10,10,0.1)] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
                <ContainerBackgroundImage7 additionalClassNames="h-[15px] w-[117.238px]">
                  <div className="bg-[#00c950] opacity-50 rounded-[26843500px] shrink-0 size-[8px]" data-name="Container" />
                  <BackgroundImage8 additionalClassNames="h-[15px] w-[101.238px]">
                    <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15px] left-0 not-italic text-[#4a4a4a] text-[10px] top-[-0.2px] whitespace-nowrap">AI-powered workspace</p>
                  </BackgroundImage8>
                </ContainerBackgroundImage7>
              </div>
            </div>
            <div aria-hidden="true" className="absolute border-[1.6px] border-[rgba(10,10,10,0.1)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_20px_60px_0px_rgba(0,0,0,0.15)]" />
          </div>
          </div>
          <div className="content-stretch flex flex-col h-[521px] items-start justify-between relative shrink-0 w-full max-w-[355px] lg:ml-auto lg:shrink-0" data-name="Container">
            <div className="relative shrink-0 size-[256px]" data-name="App">
              <div className="absolute bg-[#f5f1e8] border-4 border-solid border-white left-0 overflow-clip rounded-[24px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] size-[256px] top-0" data-name="Container">
                <BackgroundImage1 additionalClassNames="opacity-90 size-[248px]" src={imgSmart} />
                <div className="absolute bg-gradient-to-t from-[rgba(10,10,10,0.4)] left-0 size-[248px] to-[rgba(0,0,0,0)] top-0" data-name="Container">
                  <div className="absolute left-[-4px] size-[261px] top-[-7.21px]" data-name="ChatGPT Image 20 мар. 2026 г., 18_04_15 1">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img alt="" className="absolute inset-0 h-full w-full object-cover object-center" src={imgSmart} />
                    </div>
                  </div>
                </div>
              </div>
              <BackgroundImage15 additionalClassNames="left-[179.01px] size-[97.98px] top-[-20.99px]">
                <div className="flex-none rotate-15">
                  <div className="content-stretch flex items-center justify-center pl-[22.083px] pr-[22.095px] py-[4px] relative rounded-[26843500px] size-[80px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(107, 39, 50) 0%, rgb(103, 38, 49) 11.111%, rgb(100, 37, 47) 22.222%, rgb(96, 36, 46) 33.333%, rgb(92, 36, 45) 44.444%, rgb(88, 35, 43) 55.556%, rgb(85, 34, 42) 66.667%, rgb(81, 33, 41) 77.778%, rgb(78, 32, 39) 88.889%, rgb(74, 31, 38) 100%)" }}>
                    <div aria-hidden="true" className="absolute border-4 border-solid border-white inset-0 pointer-events-none rounded-[26843500px] shadow-[0px_20px_25px_0px_rgba(0,0,0,0.1),0px_8px_10px_0px_rgba(0,0,0,0.1)]" />
                    <BackgroundImage8 additionalClassNames="h-[53.74px] w-[50.707px]">
                      <IconBackgroundImage5 additionalClassNames="absolute left-[13.36px] top-[-0.34px]">
                        <path d={svgPaths.p11d16a80} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        <path d="M3 9H21" id="Vector_2" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        <path d="M9 21V9" id="Vector_3" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </IconBackgroundImage5>
                      <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[10px] left-[24.86px] not-italic text-[#faf7f0] text-[8px] text-center top-[30.66px] tracking-[0.2px] uppercase whitespace-nowrap">платформа</p>
                      <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[10px] left-[25.36px] not-italic text-[#faf7f0] text-[8px] text-center top-[39.18px] tracking-[0.2px] uppercase whitespace-nowrap">будущего</p>
                    </BackgroundImage8>
                  </div>
                </div>
              </BackgroundImage15>
              <div className="absolute flex h-[42.545px] items-center justify-center left-[13px] top-[221.79px] w-[165.711px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
                <div className="-rotate-3 flex-none">
                  <div className="bg-white content-stretch flex flex-col h-[34px] items-start pb-[1.6px] pt-[10.509px] px-[18.078px] relative rounded-[14px]" data-name="Container">
                    <div aria-hidden="true" className="absolute border-[1.6px] border-[rgba(10,10,10,0.1)] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)]" />
                    <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] not-italic relative shrink-0 text-[#b8924f] text-[10px] tracking-[0.25px] uppercase whitespace-nowrap">умное пространство</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[12.001px] items-start relative shrink-0 w-full" data-name="App">
              <BackgroundImage11>
                <BackgroundImage2>
                  <path d="M6.66667 1.66667V5" id="Vector" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d="M13.3333 1.66667V5" id="Vector_2" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d={svgPaths.p1da67b80} id="Vector_3" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d="M2.5 8.33333H17.5" id="Vector_4" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </BackgroundImage2>
                <ContainerBackgroundImage3 text="Контент-календарь" text1="План публикаций на месяц" />
              </BackgroundImage11>
              <BackgroundImage11>
                <BackgroundImage2>
                  <path d={svgPaths.pdf995c0} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d="M7.5 15H12.5" id="Vector_2" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d="M8.33333 18.3333H11.6667" id="Vector_3" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </BackgroundImage2>
                <ContainerBackgroundImage3 text="Генератор идей" text1="AI подскажет темы" />
              </BackgroundImage11>
              <BackgroundImage11>
                <BackgroundImage2>
                  <path d={svgPaths.pa378d80} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d={svgPaths.p344a9780} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </BackgroundImage2>
                <ContainerBackgroundImage3 text="Редактор статей" text1="Всё в одном месте" />
              </BackgroundImage11>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[18px] items-center px-0 w-full min-w-0 max-w-full relative z-10 shrink-0" data-name="Container">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[22.5px] not-italic relative shrink-0 text-[#4a4a4a] text-[15px] text-center max-w-[min(720px,100%)] w-full px-0">Начните с Telegram-бота — и получите полный доступ к веб-платформе, когда она выйдет</p>
          <div className="bg-[#f5f1e8] content-stretch flex gap-[3px] items-center px-[16px] py-[12px] relative rounded-[26843500px] shrink-0" data-name="App">
            <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(184,146,79,0.3)] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
            <IconBackgroundImage4 />
            <p className="font-['Inter:Medium',sans-serif] font-medium leading-[19.5px] not-italic relative shrink-0 text-[#6b2732] text-[13px] text-center whitespace-nowrap">Один аккаунт для всех платформ</p>
          </div>
        </div>
        </div>
      </div>
      <div className="relative z-0 md:absolute md:left-0 w-full overflow-visible md:top-[8961px]" data-name="Section">
        <FullBleedBg className="bg-[#f5efe1]" />
        <div className="content-stretch flex flex-col gap-[24px] md:gap-[48px] items-center px-[64px] md:px-[160px] py-[48px] md:py-[80px] overflow-clip w-full">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[59.123px] not-italic relative shrink-0 text-[#0a0a0a] text-[54px] text-center tracking-[-1.3437px] whitespace-nowrap">Что вы получаете</p>
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-name="Container">
          <div className="content-stretch flex gap-[24px] items-stretch justify-center flex-wrap relative shrink-0 w-full">
            <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[32px] items-start p-[32px] relative rounded-[24px] shrink-0 w-full min-w-0 flex-1 basis-0" data-name="Container">
              <div aria-hidden="true" className="absolute border-[1.6px] border-[rgba(10,10,10,0.1)] border-solid inset-0 pointer-events-none rounded-[24px]" />
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                <div className="content-stretch flex items-center justify-center px-[16px] relative rounded-[16px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 size-[64px]" data-name="App" style={{ backgroundImage: "linear-gradient(135deg, rgb(107, 39, 50) 0%, rgb(103, 38, 49) 11.111%, rgb(100, 37, 47) 22.222%, rgb(96, 36, 46) 33.333%, rgb(92, 36, 45) 44.444%, rgb(88, 35, 43) 55.556%, rgb(85, 34, 42) 66.667%, rgb(81, 33, 41) 77.778%, rgb(78, 32, 39) 88.889%, rgb(74, 31, 38) 100%)" }}>
                  <IconBackgroundImage8>
                    <path d={svgPaths.p29ed4e00} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                  </IconBackgroundImage8>
                </div>
                <div className="bg-[#f5f1e8] content-stretch flex items-center justify-center pl-[12.338px] pr-[12.337px] relative rounded-[26843500px] shrink-0 size-[40px]" data-name="App">
                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[#6b2732] text-[16px] whitespace-nowrap">01</p>
                </div>
              </div>
              <AppBackgroundImage1 text="Быстрее старт" text1="Не нужно долго думать, с чего начать." />
            </div>
            <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[32px] items-start p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-full min-w-0 flex-1 basis-0" data-name="Container">
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                <div className="content-stretch flex items-center justify-center px-[16px] relative rounded-[16px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 size-[64px]" data-name="App" style={{ backgroundImage: "linear-gradient(135deg, rgb(184, 146, 79) 0%, rgb(181, 144, 77) 10%, rgb(178, 141, 76) 20%, rgb(175, 139, 74) 30%, rgb(172, 136, 73) 40%, rgb(169, 134, 71) 50%, rgb(166, 132, 69) 60%, rgb(163, 129, 68) 70%, rgb(160, 127, 66) 80%, rgb(157, 124, 65) 90%, rgb(154, 122, 63) 100%)" }}>
                  <IconBackgroundImage8>
                    <path d={svgPaths.p1dee4500} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                    <path d={svgPaths.pde53700} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                  </IconBackgroundImage8>
                </div>
                <div className="bg-[#f5f1e8] content-stretch flex items-center justify-center pl-[11.113px] pr-[11.112px] relative rounded-[26843500px] shrink-0 size-[40px]" data-name="App">
                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[#b8924f] text-[16px] whitespace-nowrap">02</p>
                </div>
              </div>
              <AppBackgroundImage1 text="Меньше правок" text1="Текст сразу ближе к рабочему результату." />
            </div>
          </div>
          <div className="content-stretch flex gap-[24px] items-stretch justify-center flex-wrap relative shrink-0 w-full">
            <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[32px] items-start p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-full min-w-0 flex-1 basis-0" data-name="Container">
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                <AppBackgroundImage3 additionalClassNames="px-[16px] size-[64px]">
                  <IconBackgroundImage8>
                    <path d={svgPaths.p38512700} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                    <path d="M20 7.68533V27.6853" id="Vector_2" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                    <path d="M12 4.31467V24.3147" id="Vector_3" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                  </IconBackgroundImage8>
                </AppBackgroundImage3>
                <div className="bg-[#f5f1e8] content-stretch flex items-center justify-center pl-[11.113px] pr-[11.112px] relative rounded-[26843500px] shrink-0 size-[40px]" data-name="App">
                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[#0a0a0a] text-[16px] whitespace-nowrap">03</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0" data-name="App">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[42px] relative shrink-0 text-[#0a0a0a] text-[24px] tracking-[-0.7px] whitespace-nowrap">Понятный процесс</p>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[27.2px] relative shrink-0 text-[#4a4a4a] text-[16px] w-full min-w-0 max-w-full">Сервис ведёт через вопросы, а не заставляет разбираться в промптах.</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[32px] items-start overflow-clip p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-full min-w-0 flex-1 basis-0" data-name="Container" style={{ backgroundImage: "linear-gradient(153.315deg, rgb(107, 39, 50) 0%, rgb(103, 38, 49) 11.111%, rgb(100, 37, 47) 22.222%, rgb(96, 36, 46) 33.333%, rgb(92, 36, 45) 44.444%, rgb(88, 35, 43) 55.556%, rgb(85, 34, 42) 66.667%, rgb(81, 33, 41) 77.778%, rgb(78, 32, 39) 88.889%, rgb(74, 31, 38) 100%)" }}>
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                <div className="bg-white content-stretch flex items-center justify-center px-[16px] relative rounded-[16px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 size-[64px]" data-name="App">
                  <IconBackgroundImage8>
                    <path d={svgPaths.p3ae45f00} id="Vector" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                    <path d={svgPaths.p1936bd80} id="Vector_2" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                    <path d={svgPaths.pb9e700} id="Vector_3" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                    <path d={svgPaths.p2f8d9f80} id="Vector_4" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                  </IconBackgroundImage8>
                </div>
                <div className="bg-[#b8924f] content-stretch flex items-center justify-center pl-[10.938px] pr-[10.95px] relative rounded-[26843500px] shrink-0 size-[40px]" data-name="App">
                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[#faf7f0] text-[16px] whitespace-nowrap">04</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] h-[108.4px] items-start not-italic relative shrink-0 text-[#faf7f0] w-full" data-name="App">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[42px] relative shrink-0 text-[24px] tracking-[-0.7px] whitespace-nowrap">Системный контент</p>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[27.2px] relative shrink-0 text-[16px] w-full min-w-0 max-w-full">Не только статьи, но и движение к контент-плану и календарю.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Container">
          <div className="bg-white content-stretch flex items-center px-[24.8px] py-[12.8px] relative rounded-[16px] shrink-0" data-name="Container">
            <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(184,146,79,0.3)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]" />
            <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16.5px] not-italic relative shrink-0 text-[#b8924f] text-[11px] tracking-[0.275px] uppercase whitespace-nowrap">Одобрено классиками</p>
          </div>
          <div className="content-stretch flex items-center px-[24.8px] py-[12.8px] relative rounded-[16px] shrink-0" data-name="Container" style={{ backgroundImage: "linear-gradient(167.528deg, rgba(107, 39, 50, 0.05) 0%, rgba(184, 146, 79, 0.05) 100%)" }}>
            <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(107,39,50,0.2)] border-solid inset-0 pointer-events-none rounded-[16px]" />
            <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16.5px] not-italic relative shrink-0 text-[#6b2732] text-[11px] tracking-[0.275px] uppercase whitespace-nowrap">Без воды и шаблонов</p>
          </div>
          <div className="bg-white content-stretch flex items-center px-[24.8px] py-[12.8px] relative rounded-[16px] shrink-0" data-name="Container">
            <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(10,10,10,0.1)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]" />
            <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16.5px] not-italic relative shrink-0 text-[#4a4a4a] text-[11px] tracking-[0.275px] uppercase whitespace-nowrap">Editorial quality</p>
          </div>
        </div>
        <ContainerBackgroundImage9 additionalClassNames="left-[120px] pt-[-4.394px] top-[56px]">
          <div className="flex-none rotate-12 w-full">
            <div className="h-[180px] relative w-full" data-name="Container">
              <p className="absolute font-['Georgia:Bold',sans-serif] leading-[180px] left-[-32.48px] not-italic text-[#0a0a0a] text-[120px] top-[5.99px] whitespace-nowrap">{`"`}</p>
            </div>
          </div>
        </ContainerBackgroundImage9>
        <ContainerBackgroundImage9 additionalClassNames="left-[1107px] pt-[-4.393px] top-[714px]">
          <div className="-rotate-12 flex-none w-full">
            <div className="h-[180px] relative w-full" data-name="Container">
              <p className="absolute font-['Georgia:Bold',sans-serif] leading-[180px] left-[7.13px] not-italic text-[#0a0a0a] text-[120px] top-[-12.36px] whitespace-nowrap">{`"`}</p>
            </div>
          </div>
        </ContainerBackgroundImage9>
        </div>
      </div>
      <div className="relative z-0 md:absolute md:left-0 w-full overflow-visible md:top-[10819px]" data-name="Section">
        <FullBleedBg className="bg-[#f5efe1]" />
        <div className="content-stretch flex flex-col gap-[24px] md:gap-[48px] items-center px-[64px] md:px-[160px] py-[48px] md:py-[80px] overflow-clip w-full">
        <div className="h-[620.95px] overflow-clip relative rounded-[40px] shadow-[0px_32px_64px_0px_rgba(0,0,0,0.2)] shrink-0 w-full" data-name="Container" style={{ backgroundImage: "linear-gradient(151.211deg, rgb(10, 10, 10) 0%, rgb(13, 13, 13) 10%, rgb(16, 16, 16) 20%, rgb(19, 19, 19) 30%, rgb(22, 22, 22) 40%, rgb(25, 25, 25) 50%, rgb(29, 29, 29) 60%, rgb(32, 32, 32) 70%, rgb(35, 35, 35) 80%, rgb(39, 39, 39) 90%, rgb(42, 42, 42) 100%)" }}>
          <div className="absolute bg-[rgba(184,146,79,0.1)] blur-[64px] left-[716px] rounded-[26843500px] size-[384px] top-0" data-name="Container" />
          <div className="absolute grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[620.95px] left-0 top-0 w-full" data-name="Container">
            <div className="col-1 h-[620.95px] justify-self-stretch relative row-1 shrink-0" data-name="Container">
              <div className="flex flex-col justify-center size-full">
                <div className="content-stretch flex flex-col items-start justify-center pl-[64px] py-[64px] relative size-full">
                  <div className="relative shrink-0" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[40px] items-start relative">
                      <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[414px]">
                        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="App">
                          <div className="bg-[#b8924f] opacity-50 rounded-[26843500px] shrink-0 size-[8px]" data-name="Container" />
                          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#b8924f] text-[12px] tracking-[0.3px] uppercase whitespace-nowrap">Готовы начать?</p>
                        </div>
                        <div className="content-stretch flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold items-start leading-[45.984px] not-italic relative shrink-0 text-[#faf7f0] text-[42px] tracking-[-1.0451px] w-[367px]" data-name="App">
                          <p className="relative shrink-0 whitespace-nowrap">Пишите с кайфом,</p>
                          <p className="min-w-full relative shrink-0 w-[min-content]">а не через боль</p>
                        </div>
                        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[28.8px] min-w-full not-italic relative shrink-0 text-[#faf7f0] text-[18px] w-[min-content]">Попробуйте ContentZavod AI | R4W и посмотрите, как быстро можно перейти от идеи к готовому материалу.</p>
                      </div>
                      <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="App">
                        <div className="bg-[#b8924f] h-[65px] relative rounded-[16px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-[418px]" data-name="Button">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center justify-center pl-[111.688px] pr-[111.7px] relative size-full">
                            <BackgroundImage5>
                              <g clipPath="url(#clip0_1_885)" id="Icon">
                                <path d={svgPaths.p7de2100} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                                <path d={svgPaths.p31491280} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                              </g>
                              <defs>
                                <clipPath id="clip0_1_885">
                                  <rect fill="white" height="20" width="20" />
                                </clipPath>
                              </defs>
                            </BackgroundImage5>
                            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[25.5px] not-italic relative shrink-0 text-[#0a0a0a] text-[17px] text-center whitespace-nowrap">Попробовать сейчас</p>
                          </div>
                        </div>
                        <div className="bg-[rgba(255,255,255,0.1)] h-[65px] relative rounded-[16px] shrink-0 w-[418px]" data-name="Button">
                          <div aria-hidden="true" className="absolute border-[1.6px] border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[16px]" />
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center justify-center px-[129.825px] py-[1.6px] relative size-full">
                            <BackgroundImage2>
                              <path d={svgPaths.pd919a80} id="Vector" stroke="var(--stroke-0, #FAF7F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                              <path d={svgPaths.p189c1170} id="Vector_2" stroke="var(--stroke-0, #FAF7F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                            </BackgroundImage2>
                            <BackgroundImage8 additionalClassNames="h-[25.5px] w-[130.35px]">
                              <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[25.5px] left-[65.5px] not-italic text-[#faf7f0] text-[17px] text-center top-[-1.2px] whitespace-nowrap">Оставить заявку</p>
                            </BackgroundImage8>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[12px] h-[21px] items-center opacity-60 relative shrink-0 w-[422px]" data-name="App">
                        <BackgroundImage4>
                          <g clipPath="url(#clip0_1_1059)" id="Icon">
                            <path d={svgPaths.p39ee6532} id="Vector" stroke="var(--stroke-0, #FAF7F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                            <path d={svgPaths.p17134c00} id="Vector_2" stroke="var(--stroke-0, #FAF7F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                          </g>
                          <defs>
                            <clipPath id="clip0_1_1059">
                              <rect fill="white" height="16" width="16" />
                            </clipPath>
                          </defs>
                        </BackgroundImage4>
                        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#faf7f0] text-[14px] whitespace-nowrap">Бесплатный старт • Без привязки карты</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-2 h-[620.95px] justify-self-stretch relative row-1 shrink-0" data-name="Container">
              <div className="absolute left-[115px] min-[2560px]:left-[200px] min-[3840px]:left-[280px] size-[320px] top-[150.48px]" data-name="App">
                <div className="absolute bg-[#f5f1e8] border-4 border-[rgba(255,255,255,0.1)] border-solid left-0 overflow-clip rounded-[32px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] size-[320px] top-0" data-name="Container">
                  <BackgroundImage1 additionalClassNames="size-[312px]" src={imgReady} />
                  <div className="absolute bg-gradient-to-t from-[rgba(10,10,10,0.3)] left-0 size-[312px] to-[rgba(0,0,0,0)] top-0" data-name="Container">
                    <div className="absolute left-[-5px] size-[322px] top-[-4.48px]" data-name="ChatGPT Image 20 мар. 2026 г., 18_23_44 1">
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img alt="" className="absolute inset-0 h-full w-full object-cover object-center" src={imgReady} />
                      </div>
                    </div>
                  </div>
                </div>
                <BackgroundImage15 additionalClassNames="left-[228.81px] size-[118.384px] top-[-27.19px]">
                  <div className="flex-none rotate-[15.69deg]">
                    <div className="bg-[#b8924f] content-stretch flex flex-col items-center justify-center px-[27.582px] py-[4px] relative rounded-[26843500px] size-[96px]" data-name="Container">
                      <div aria-hidden="true" className="absolute border-4 border-[#0a0a0a] border-solid inset-0 pointer-events-none rounded-[26843500px] shadow-[0px_20px_25px_0px_rgba(0,0,0,0.1),0px_8px_10px_0px_rgba(0,0,0,0.1)]" />
                      <IconBackgroundImage8>
                        <path d={svgPaths.p1dee4500} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                        <path d={svgPaths.pde53700} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                      </IconBackgroundImage8>
                      <div className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[11.25px] not-italic relative shrink-0 text-[#0a0a0a] text-[8px] text-center tracking-[0.225px] uppercase whitespace-nowrap">
                        <p className="mb-0">Утверждено</p>
                        <p>литераторами</p>
                      </div>
                    </div>
                  </div>
                </BackgroundImage15>
                <div className="absolute flex h-[81.433px] items-center justify-center left-[-27px] top-[252.52px] w-[216.136px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "43" } as React.CSSProperties}>
                  <div className="flex-none rotate-[-6.2deg]">
                    <div className="bg-white content-stretch flex flex-col gap-[4px] items-start px-[24px] py-[12px] relative rounded-[16px]" data-name="Container">
                      <div aria-hidden="true" className="absolute border-[1.6px] border-[rgba(10,10,10,0.1)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_20px_25px_0px_rgba(0,0,0,0.1),0px_8px_10px_0px_rgba(0,0,0,0.1)]" />
                      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] not-italic relative shrink-0 text-[#6b2732] text-[11px] tracking-[0.275px] uppercase whitespace-nowrap">классическое качество</p>
                      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[13.5px] min-w-full not-italic relative shrink-0 text-[#4a4a4a] text-[9px] w-[min-content]">Современный ИИ</p>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[rgba(107,39,50,0.1)] content-stretch flex items-center justify-center left-[264px] px-[29.8px] rounded-[26843500px] size-[80px] top-[264px]" data-name="Container">
                  <BackgroundImage8 additionalClassNames="h-[60px] opacity-50 w-[20.4px]">
                    <p className="absolute font-['Georgia:Bold',sans-serif] leading-[60px] left-0 not-italic text-[#faf7f0] text-[40px] top-[-0.8px] whitespace-nowrap">{`"`}</p>
                  </BackgroundImage8>
                </div>
              </div>
              <div className="absolute content-stretch flex flex-col items-start left-[32px] opacity-50 size-[32px] top-[80px]" data-name="App">
                <div className="h-[32px] opacity-40 overflow-clip relative shrink-0 w-full" data-name="Icon">
                  <div className="absolute inset-[8.33%_8.32%_8.33%_8.34%]" data-name="Vector">
                    <div className="absolute inset-[-5%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.334 29.334">
                        <path d={svgPaths.p18172a00} id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute inset-[12.5%_16.67%_70.83%_83.33%]" data-name="Vector">
                    <div className="absolute inset-[-25%_-1.33px]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.66667 8">
                        <path d="M1.33333 1.33333V6.66667" id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-[79.17%] left-3/4 right-[8.33%] top-[20.83%]" data-name="Vector">
                    <div className="absolute inset-[-1.33px_-25%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 2.66667">
                        <path d="M6.66667 1.33333H1.33333" id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute inset-[70.83%_83.33%_20.83%_16.67%]" data-name="Vector">
                    <div className="absolute inset-[-50%_-1.33px]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.66667 5.33333">
                        <path d="M1.33333 1.33333V4" id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-1/4 left-[12.5%] right-[79.17%] top-3/4" data-name="Vector">
                    <div className="absolute inset-[-1.33px_-50%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.33333 2.66667">
                        <path d="M4 1.33333H1.33333" id="Vector" stroke="var(--stroke-0, #B8924F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute content-stretch flex flex-col items-start left-[494px] opacity-52 size-[24px] top-[500.95px]" data-name="App">
                <div className="h-[24px] opacity-30 overflow-clip relative shrink-0 w-full" data-name="Icon">
                  <div className="absolute inset-[8.33%_8.32%_8.33%_8.34%]" data-name="Vector">
                    <div className="absolute inset-[-5%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.0005 22.0005">
                        <path d={svgPaths.p3fc84b00} id="Vector" stroke="var(--stroke-0, #FAF7F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute inset-[12.5%_16.67%_70.83%_83.33%]" data-name="Vector">
                    <div className="absolute inset-[-25%_-1px]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 6">
                        <path d="M1 1V5" id="Vector" stroke="var(--stroke-0, #FAF7F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-[79.17%] left-3/4 right-[8.33%] top-[20.83%]" data-name="Vector">
                    <div className="absolute inset-[-1px_-25%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 2">
                        <path d="M5 1H1" id="Vector" stroke="var(--stroke-0, #FAF7F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute inset-[70.83%_83.33%_20.83%_16.67%]" data-name="Vector">
                    <div className="absolute inset-[-50%_-1px]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
                        <path d="M1 1V3" id="Vector" stroke="var(--stroke-0, #FAF7F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-1/4 left-[12.5%] right-[79.17%] top-3/4" data-name="Vector">
                    <div className="absolute inset-[-1px_-50%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 2">
                        <path d="M3 1H1" id="Vector" stroke="var(--stroke-0, #FAF7F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
      <div className="relative z-0 md:absolute content-stretch flex flex-col gap-[24px] md:gap-[48px] items-center md:left-0 px-[64px] md:px-[160px] py-[48px] md:py-[80px] md:top-[752px] md:z-[10] w-full" data-name="Section">
        <FullBleedBg className="bg-[#f5efe1]" />
        <div className="absolute flex h-[619px] items-center justify-center left-0 top-[-139px] w-full">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="h-[619px] relative w-full" data-name="Vector">
              <svg className="absolute block h-full w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1210 619">
                <path d={svgPaths.p2e6c6c00} fill="#F5EFE1" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[24px] items-center not-italic px-0 w-full relative shrink-0 text-center" data-name="Container">
          <div className="content-stretch flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold items-center leading-[59.123px] relative shrink-0 text-[#0a0a0a] text-[54px] tracking-[-0.54px] w-[742px]" data-name="h1">
            <p className="min-w-full relative shrink-0 w-[min-content]">Контент нужен постоянно.</p>
            <p className="relative shrink-0 whitespace-nowrap">Писать — хочется не всегда.</p>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[18px] w-[640px]">Большинство AI-инструментов выдают шаблонные тексты, требуют сложных промптов и всё равно оставляют много ручной работы.</p>
        </div>
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-name="Container">
          <div className="content-stretch flex gap-[24px] items-stretch justify-center flex-wrap relative shrink-0 w-full">
            <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[32px] items-start overflow-clip p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-full min-w-0 flex-1 basis-0" data-name="Container">
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="icon">
                <IconBackgroundImage9>
                  <path d={svgPaths.p3d885880} id="Vector" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
                  <path d={svgPaths.p108df500} id="Vector_2" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
                  <path d={svgPaths.p158f1e00} id="Vector_3" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
                  <path d={svgPaths.p283d7940} id="Vector_4" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
                </IconBackgroundImage9>
                <BackgroundImageAndText text="мучения" />
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 w-[409px]" data-name="text">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[36px] relative shrink-0 text-[#0a0a0a] text-[24px] tracking-[-0.6px] w-full">Пустой лист</p>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[25.6px] relative shrink-0 text-[#4a4a4a] text-[16px] w-full">Сложно начать и быстро собрать мысли в нормальный материал.</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[32px] items-start overflow-clip p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-full min-w-0 flex-1 basis-0" data-name="Container">
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="icon">
                <IconBackgroundImage9>
                  <path d={svgPaths.p19a01780} id="Vector" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
                  <path d="M20 13.3333V20" id="Vector_2" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
                  <path d="M20 26.6667H20.0167" id="Vector_3" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
                </IconBackgroundImage9>
                <AppBackgroundImageAndText text="сложно" />
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 w-full" data-name="text">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[36px] min-w-full relative shrink-0 text-[#0a0a0a] text-[24px] tracking-[-0.6px] w-[min-content]">Непонятные промпты</p>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[25.6px] relative shrink-0 text-[#4a4a4a] text-[16px] w-[418px]">Чтобы получить хороший текст, нужно уметь правильно ставить задачу.</p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[24px] items-stretch justify-center flex-wrap relative shrink-0 w-full">
            <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[32px] items-start overflow-clip p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-full min-w-0 flex-1 basis-0" data-name="Container">
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="icon">
                <IconBackgroundImage9>
                  <path d={svgPaths.p1c40e300} id="Vector" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
                  <path d={svgPaths.p3457e780} id="Vector_2" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
                </IconBackgroundImage9>
                <BackgroundImageAndText text="сырой текст" />
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 w-[466.8px]" data-name="text">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[36px] min-w-full relative shrink-0 text-[#0a0a0a] text-[24px] tracking-[-0.6px] w-[min-content]">Слишком много воды</p>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[25.6px] relative shrink-0 text-[#4a4a4a] text-[16px] w-[435px]">Обычные AI-тексты часто выглядят шаблонно, сухо и неубедительно.</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[32px] items-start overflow-clip p-[32px] relative rounded-[24px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.06)] shrink-0 w-full min-w-0 flex-1 basis-0 min-h-[236px]" data-name="Container">
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="icon">
                <IconBackgroundImage9>
                  <path d="M20 33.3333H35" id="Vector" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
                  <path d={svgPaths.pe9bc680} id="Vector_2" stroke="var(--stroke-0, #6B2732)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
                </IconBackgroundImage9>
                <AppBackgroundImageAndText text="редактура" />
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 w-full" data-name="text">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[36px] min-w-full relative shrink-0 text-[#0a0a0a] text-[24px] tracking-[-0.6px] w-[min-content]">Снова редактировать</p>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[25.6px] relative shrink-0 text-[#4a4a4a] text-[16px] whitespace-nowrap">Результат приходится долго переписывать вручную.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex gap-[24px] h-[136px] items-center overflow-clip px-6 py-6 relative rounded-[24px] shrink-0 w-[380px]" data-name="Container">
          <div className="relative shrink-0 size-[136px]" data-name="0c00e526-75ec-441b-9889-30f4e14140ad 2">
            <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBrevity} />
          </div>
          <div className="h-[85px] relative shrink-0" data-name="Container">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] h-full items-start relative">
              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#6b2732] text-[12px] tracking-[0.3px] uppercase whitespace-nowrap">Антон Павлович</p>
              <div className="font-['Inter:Italic',sans-serif] font-normal italic leading-[21px] relative shrink-0 text-[#4a4a4a] text-[16px] w-[174px]">
                <p className="mb-0">{`"Краткость — сестра таланта,`}</p>
                <p>{`но где её найти?"`}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}