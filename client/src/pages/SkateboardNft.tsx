import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SearchIcon,
} from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const navigationLinks = [
  { label: "Market", href: "#market" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Contact us", href: "#contact" },
];

const avatarImages = [
  "/figmaAssets/ellipse-2.png",
  "/figmaAssets/ellipse-3.png",
  "/figmaAssets/ellipse-4.png",
];

const categoryButtons = [
  { label: "Fun, Cool, Adorable", variant: "filled" as const },
  { label: "Complete Freedom", variant: "outlined" as const },
  { label: "Play To Earn", variant: "outlined" as const },
];

const skateboards = [
  {
    id: 1,
    name: "Pro Skater 1",
    image: "/figmaAssets/pngegg--4--1.png",
    featured: false,
  },
  {
    id: 2,
    name: "Pro Skater 2",
    image: "/figmaAssets/pngegg--4--1-1.png",
    featured: true,
  },
  {
    id: 3,
    name: "Pro Skater 3",
    image: "/figmaAssets/pngegg--4--1-2.png",
    featured: false,
  },
];

export const SkateboardNft = (): JSX.Element => {
  return (
    <div className="bg-[#0e0534] w-full min-w-[1440px] min-h-screen relative overflow-hidden">
      <img
        className="absolute w-[48.40%] top-[978px] left-[70.19%] h-[1049px]"
        alt="Rectangle"
        src="/figmaAssets/rectangle.png"
      />

      <img
        className="absolute top-[757px] left-0 w-[713px] h-[581px]"
        alt="Oloe"
        src="/figmaAssets/olo2e31-2.png"
      />

      <img
        className="absolute w-[48.40%] top-0 left-0 h-[917px]"
        alt="Rectangle"
        src="/figmaAssets/rectangle-1.png"
      />

      <img
        className="absolute w-[87.93%] h-[62.42%] top-0 left-[26.21%]"
        alt="Group"
        src="/figmaAssets/group.png"
      />

      <img
        className="absolute w-[30.44%] h-[35.34%] top-[6.14%] left-[57.39%]"
        alt="Group"
        src="/figmaAssets/group-1.png"
      />

      <header className="relative z-10 flex items-center justify-between px-[135px] py-[23px]">
        <img
          className="w-[145px] h-[45px]"
          alt="Logo"
          src="/figmaAssets/group-2.png"
        />

        <nav className="flex items-center gap-[50px]">
          {navigationLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="font-normal-text-semi-bold font-[number:var(--normal-text-semi-bold-font-weight)] text-white text-[length:var(--normal-text-semi-bold-font-size)] tracking-[var(--normal-text-semi-bold-letter-spacing)] leading-[var(--normal-text-semi-bold-line-height)] whitespace-nowrap [font-style:var(--normal-text-semi-bold-font-style)] hover:opacity-80 transition-opacity"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-[18px]">
          <Button
            variant="ghost"
            size="icon"
            className="w-[52px] h-[52px] rounded-full bg-[url(/figmaAssets/ellipse-1.svg)] bg-[100%_100%] hover:opacity-80"
          >
            <SearchIcon className="w-[27px] h-[27px] text-white" />
          </Button>

          <Button className="h-[52px] px-[26px] py-4 rounded-[30px] bg-[linear-gradient(127deg,rgba(162,30,206,1)_0%,rgba(242,86,113,1)_47%,rgba(255,203,81,1)_100%)] hover:opacity-90 transition-opacity">
            <span className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg text-center tracking-[0] leading-[normal] whitespace-nowrap">
              UploadIcon
            </span>
            <div className="w-[25px] h-[25px] ml-[5px]">
              <img
                className="w-[63.33%] h-[74.62%]"
                alt="UploadIcon icon"
                src="/figmaAssets/group-1-1.png"
              />
            </div>
          </Button>
        </div>
      </header>

      <main className="relative z-10">
        <section className="px-[135px] pt-[100px] pb-[150px]">
          <div className="flex items-start justify-between">
            <div className="w-[45%]">
              <img
                className="w-[5.22%] h-auto mb-8"
                alt="Decorative star"
                src="/figmaAssets/group-3.png"
              />

              <h1 className="font-heading-1 font-[number:var(--heading-1-font-weight)] text-white text-[length:var(--heading-1-font-size)] tracking-[var(--heading-1-letter-spacing)] leading-[var(--heading-1-line-height)] [font-style:var(--heading-1-font-style)] mb-6">
                Discover Your
              </h1>

              <div className="relative mb-6">
                <img
                  className="w-[540px] h-[54px]"
                  alt="Discover your skateboard nft"
                  src="/figmaAssets/discover-your-skateboard-nft.svg"
                />
              </div>

              <h1 className="font-heading-1 font-[number:var(--heading-1-font-weight)] text-white text-[length:var(--heading-1-font-size)] tracking-[var(--heading-1-letter-spacing)] leading-[var(--heading-1-line-height)] [font-style:var(--heading-1-font-style)] mb-8">
                NFT
              </h1>

              <p className="font-paragraph-1-regular font-[number:var(--paragraph-1-regular-font-weight)] text-dark-shade-2 text-[length:var(--paragraph-1-regular-font-size)] tracking-[var(--paragraph-1-regular-letter-spacing)] leading-[var(--paragraph-1-regular-line-height)] [font-style:var(--paragraph-1-regular-font-style)] mb-10 max-w-[520px]">
                Make the world a better place with cryptocurrency. Your guide to
                the world of an open financial system.
              </p>

              <div className="flex items-center gap-4">
                <Button className="h-auto px-[26px] py-4 rounded-[30px] bg-[linear-gradient(127deg,rgba(162,30,206,1)_0%,rgba(242,86,113,1)_47%,rgba(255,203,81,1)_100%)] hover:opacity-90 transition-opacity">
                  <span className="[font-family:'Roboto',Helvetica] font-medium text-white text-[19px] text-center tracking-[0] leading-[normal] whitespace-nowrap">
                    Discover Now
                  </span>
                  <ArrowRightIcon className="w-7 h-7 ml-[5px]" />
                </Button>

                <div className="flex items-center -space-x-3">
                  {avatarImages.map((src, index) => (
                    <img
                      key={index}
                      className="w-[60px] h-[60px] rounded-full object-cover border-2 border-[#0e0534]"
                      alt={`Avatar ${index + 1}`}
                      src={src}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="w-[45%] relative">
              <img
                className="w-[330px] h-[496px] object-cover"
                alt="Skateboard character"
                src="/figmaAssets/pngegg--3--2.png"
              />
              <img
                className="absolute w-[36px] h-9 top-[-100px] left-[200px]"
                alt="Star decoration"
                src="/figmaAssets/vector.svg"
              />
            </div>
          </div>
        </section>

        <section className="px-[135px] pb-[150px]">
          <div className="relative">
            <Card className="w-full h-[371px] rounded-[30px] bg-dark overflow-hidden border-none">
              <CardContent className="relative h-full p-0">
                <img
                  className="absolute inset-0 w-full h-full object-cover"
                  alt="Background pattern"
                  src="/figmaAssets/mask-group.png"
                />

                <div className="absolute inset-0 flex items-center justify-between px-12">
                  <img
                    className="w-[330px] h-[496px] object-cover -mb-[125px]"
                    alt="Skateboard"
                    src="/figmaAssets/pngegg--3--2.png"
                  />

                  <div className="flex flex-col items-center max-w-[600px]">
                    <h2 className="font-heading-2 font-[number:var(--heading-2-font-weight)] text-white text-[length:var(--heading-2-font-size)] text-center tracking-[var(--heading-2-letter-spacing)] leading-[var(--heading-2-line-height)] whitespace-nowrap [font-style:var(--heading-2-font-style)] mb-6">
                      Your Best NFT Skateboard
                    </h2>

                    <p className="font-paragraph-1-regular font-[number:var(--paragraph-1-regular-font-weight)] text-white text-[length:var(--paragraph-1-regular-font-size)] text-center tracking-[var(--paragraph-1-regular-letter-spacing)] leading-[var(--paragraph-1-regular-line-height)] [font-style:var(--paragraph-1-regular-font-style)] mb-8">
                      Etiam non sagittis augue. Duis fringilla ipsum eget neque
                      imperdiet, placerat bibendum dui commodo. Nullam semper
                      fermentum facilisis
                    </p>

                    <div className="flex gap-[22px]">
                      {categoryButtons.map((button, index) => (
                        <Button
                          key={index}
                          variant={
                            button.variant === "filled" ? "default" : "outline"
                          }
                          className={`h-[49px] px-[35px] rounded-[24.67px] ${
                            button.variant === "filled"
                              ? "bg-white hover:bg-white/90"
                              : "bg-transparent border-2 border-white hover:bg-white/10"
                          }`}
                        >
                          <span
                            className={`font-normal-text-semi-bold font-[number:var(--normal-text-semi-bold-font-weight)] text-[length:var(--normal-text-semi-bold-font-size)] text-center tracking-[var(--normal-text-semi-bold-letter-spacing)] leading-[var(--normal-text-semi-bold-line-height)] whitespace-nowrap [font-style:var(--normal-text-semi-bold-font-style)] ${
                              button.variant === "filled"
                                ? "bg-[linear-gradient(127deg,rgba(162,30,206,1)_0%,rgba(242,86,113,1)_47%,rgba(255,203,81,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent]"
                                : "text-white"
                            }`}
                          >
                            {button.label}
                          </span>
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
                  <img
                    className="w-14 h-[52px]"
                    alt="Arrow decoration"
                    src="/figmaAssets/vector-3.svg"
                  />
                  <img
                    className="w-[7px] h-5"
                    alt="Arrow decoration"
                    src="/figmaAssets/vector-4.svg"
                  />
                </div>
              </CardContent>
            </Card>

            <img
              className="absolute w-[36px] h-9 top-[-50px] left-[100px]"
              alt="Star decoration"
              src="/figmaAssets/vector.svg"
            />
          </div>
        </section>

        <section className="px-[135px] pb-[150px]">
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-heading-2 font-[number:var(--heading-2-font-weight)] text-white text-[length:var(--heading-2-font-size)] tracking-[var(--heading-2-letter-spacing)] leading-[var(--heading-2-line-height)] whitespace-nowrap [font-style:var(--heading-2-font-style)]">
              Create And Sell Your NFT
            </h2>

            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="w-[73px] h-[73px] rounded-full bg-transparent border-2 border-white/20 hover:bg-white/10 rotate-180"
              >
                <ChevronLeftIcon className="w-[35px] h-[35px] text-white" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="w-[73px] h-[73px] rounded-full bg-[url(/figmaAssets/ellipse-7.svg)] bg-[100%_100%] hover:opacity-80"
              >
                <ChevronRightIcon className="w-[35px] h-[35px] text-white" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-8">
            {skateboards.map((skateboard) => (
              <Card
                key={skateboard.id}
                className={`relative bg-transparent border-none ${
                  skateboard.featured ? "pt-[105px]" : ""
                }`}
              >
                <CardContent className="flex flex-col items-center gap-8 p-0">
                  {skateboard.featured && (
                    <div className="absolute top-[105px] left-0 w-full h-[408px] rounded-[30px] border-[none] backdrop-blur backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(8px)_brightness(100%)] bg-[linear-gradient(133deg,rgba(253,135,135,0.26)_0%,rgba(253,185,135,0)_100%)] before:content-[''] before:absolute before:inset-0 before:p-[1.6px] before:rounded-[30px] before:[background:linear-gradient(114deg,rgba(255,203,81,1)_0%,rgba(255,115,199,1)_17%,rgba(255,255,255,0)_48%,rgba(255,115,199,1)_83%,rgba(255,203,81,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none" />
                  )}

                  <img
                    className={`${
                      skateboard.id === 1
                        ? "w-[152px] h-[399px]"
                        : skateboard.id === 2
                          ? "w-[111px] h-[399px]"
                          : "w-[138px] h-[399px]"
                    } object-contain relative z-10`}
                    alt={skateboard.name}
                    src={skateboard.image}
                  />

                  <h3 className="font-sub-heading-1 font-[number:var(--sub-heading-1-font-weight)] text-white text-[length:var(--sub-heading-1-font-size)] text-center tracking-[var(--sub-heading-1-letter-spacing)] leading-[var(--sub-heading-1-line-height)] whitespace-nowrap [font-style:var(--sub-heading-1-font-style)] relative z-10">
                    {skateboard.name}
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>

          <img
            className="absolute w-[57px] h-[57px] top-[729px] right-[200px]"
            alt="Star decoration"
            src="/figmaAssets/vector.svg"
          />
        </section>
      </main>
    </div>
  );
};
