import { BsArrowUpRightCircleFill } from "react-icons/bs";
import { MdCalendarMonth } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import { GoArrowUpRight } from "react-icons/go";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { useState } from "react";

const projectSlides = [
  {
    title: "Horizon Apartments",
    description:
      "Explore our diverse portfolio of architectural and construction projects that reflect our commitment to innovation, quality, and sustainable development.",
    image:
      "https://alacritys.in/wp-content/uploads/2023/11/2.-Modern-Two-Story-Home.webp",
    date: "12.06.2025",
    location: "Baku, Azerbaijan",
    area: "1122 km2",
  },
  {
    title: "Horizon Apartments",
    image:
      "https://i.pinimg.com/736x/77/74/4b/77744b6a052853f5d627ccadd585c7e8.jpg",
  },
  {
    title: "Horizon Apartments",
    image:
      "https://i.pinimg.com/736x/0f/54/d1/0f54d13c237f2ba239083e7042b0c85b.jpg",
  },
  {
    title: "Horizon Apartments",
    image:
      "https://thumbs.dreamstime.com/b/modern-luxury-house-swimming-pool-outdoor-deck-scenic-garden-view-385757217.jpg",
  },
];

const Home = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="px-4 md:px-8 xl:px-0">
      <div className="mx-auto max-w-[1440px] xl:relative xl:min-h-[1908px]">
        <div className="mt-8 xl:mt-[56px] xl:h-[152px] xl:w-[1422px] xl:px-8">
          <div className="flex flex-col gap-8 xl:flex-row">
            <div className="xl:h-[152px] xl:w-[994px]">
              <h1 className="text-[32px] leading-tight font-medium text-[#00175B] md:text-[44px] xl:text-[54px]">
                PREMIUM CONSTRUCTION
              </h1>
              <div className="mt-4 flex flex-col gap-4 sm:flex-row xl:mt-0 xl:gap-0">
                <span className="text-[16px] font-medium sm:w-[140px] sm:shrink-0 xl:h-[57px]">
                  Building with purpose and precision
                </span>
                <h2 className="text-[32px] leading-tight font-medium text-[#00175B] md:text-[44px] xl:text-[54px]">
                  ENGINEERING SOLUTIONS
                </h2>
              </div>
            </div>

            <div className="flex flex-col gap-6 xl:h-[48px] xl:w-[405px] xl:gap-[41px]">
              <p className="max-w-[405px] text-[16px] font-medium">
                We deliver tailored architectural, construction, and engineering
                solutions — from concept to completion.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button className="rounded-[190px] border border-[#00175B] px-[24px] py-[14px] md:px-[32px] md:py-[16px]">
                  Discuss the project
                </button>
                <span className="text-4xl text-[#00175B] md:text-5xl">
                  <BsArrowUpRightCircleFill />
                </span>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-10 xl:mt-0">
          <img
            className="h-[240px] w-full rounded-[24px] object-cover sm:h-[360px] lg:h-[520px] xl:absolute xl:top-[220px] xl:h-[669px] xl:w-[1440px]"
            src="https://modernsteeldoors.com/wp-content/uploads/stock-photo-modern-house-1-scaled.jpg"
            alt="Modern premium house exterior"
          />
        </section>

        <section className="mt-10 xl:absolute xl:top-[949px] xl:left-[32px] xl:h-[759px] xl:w-[1376px]">
          <div className="flex flex-col gap-6 xl:gap-[40px]">
            <div>
              <h3 className="max-w-[988px] text-[28px] leading-tight font-normal text-[#00175B] md:text-[32px] xl:h-[100px] xl:text-[36px]">
                Bringing architecture,{" "}
                <span className="inline-flex items-center justify-center rounded-[113px] bg-[#00175B] px-3 text-[28px] text-white md:text-[32px] xl:text-[36px]">
                  construction
                </span>
                <br />
                and engineering together seamlessly
              </h3>
            </div>

            <div className="relative overflow-hidden rounded-3xl xl:h-[438px] xl:w-[1376px]">
              <img
                className="h-[320px] w-full object-cover sm:h-[420px] xl:h-full"
                src="https://www.mymodernhome.com/media/images/My_Modern_Home_Plan.2e16d0ba.fill-1920x1080.format-webp_LXX2q6W.webp"
                alt="Architectural project overview"
              />

              <div className="flex flex-col gap-4 bg-black/55 p-5 text-white xl:absolute xl:bottom-0 xl:h-[289px] xl:w-[872px] xl:rounded-tr-[16px] xl:rounded-br-[16px] xl:rounded-bl-[16px]">
                <p className="text-[16px] md:text-[18px] xl:text-[20px]">
                  With a deep understanding of architecture, construction, and
                  engineering, we bring your ideas to life with clarity and
                  care. From initial sketches to fully realized buildings, our
                  team handles every stage with precision and professionalism.
                  We believe that great design should not only be functional but
                  also leave a lasting impression. Each project is tailored to
                  meet our clients&apos; needs, environment, and long-term
                  goals.
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-3">
                  <button className="h-[51px] w-[145px] rounded-full border border-white text-white">
                    Read more
                  </button>
                  <button className="text-4xl text-white md:text-5xl">
                    <BsArrowUpRightCircleFill />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:mt-2 xl:flex xl:h-[164px] xl:w-[1376px] xl:gap-[16px]">
              <div className="relative rounded-[24px] bg-[#F1F3FC] p-6 xl:h-[164px] xl:w-[448px] xl:p-0">
                <div className="flex flex-col xl:absolute xl:top-[34px] xl:left-[32px]">
                  <span className="text-[56px] leading-none font-medium xl:text-[72px]">
                    16
                  </span>
                  <span className="text-[16px]">Years of Experience</span>
                </div>
              </div>

              <div className="relative rounded-[24px] bg-[#F1F3FC] p-6 xl:h-[164px] xl:w-[448px] xl:p-0">
                <div className="flex flex-col xl:absolute xl:top-[34px] xl:left-[32px]">
                  <span className="text-[56px] leading-none font-medium xl:text-[72px]">
                    100+
                  </span>
                  <span className="text-[16px]">Satisfied Clients</span>
                </div>
              </div>

              <div className="relative rounded-[24px] bg-[#00175B] p-6 md:col-span-2 xl:h-[164px] xl:w-[448px] xl:p-0">
                <div className="flex flex-col gap-3 xl:absolute xl:top-[34px] xl:left-[32px] xl:gap-0">
                  <span className="text-[56px] leading-none font-medium text-white xl:text-[72px]">
                    200+
                  </span>
                  <div className="flex items-center justify-between gap-4 xl:w-[384px]">
                    <span className="text-[16px] text-white">
                      Projects Completed
                    </span>
                    <button className="text-3xl text-white xl:text-4xl">
                      <BsArrowUpRightCircleFill />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <section className="w-full px-4 pt-1 pb-10 sm:px-6 lg:px-10">
        <div className="mx-auto flex w-full max-w-[1350px] flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="mb-2 max-w-[710px] md:mb-10">
            <h4 className="text-[32px] leading-tight md:text-[44px] text-[#00175B]">
              Projects
            </h4>
            <p className="mt-3 text-[16px] md:text-[18px] font-light">
              Discover our wide range of architectural, construction, and
              engineering services designed to meet diverse project needs.
            </p>
          </div>

          <div className="shrink-0">
            <button className="h-[51px] w-full rounded-full border px-6 py-4 transition-colors hover:bg-black hover:text-white sm:w-auto sm:px-8 border-[#00175B]">
              See all projects
            </button>
          </div>
        </div>

        <Swiper
          spaceBetween={16}
          slidesPerView="auto"
          navigation
          pagination={{ clickable: true }}
          grabCursor
          modules={[Navigation, Pagination]}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          className="mt-10 w-full"
        >
          {projectSlides.map((project, index) => {
            const isActive = index === activeIndex;

            return (
              <SwiperSlide
                key={project.title + index}
                className={`transition-all duration-300 ${
                  isActive
                    ? "!w-[88vw] sm:!w-[520px] lg:!w-[672px]"
                    : "!w-[78vw] sm:!w-[280px] lg:!w-[310px]"
                }`}
              >
                <div className="relative h-[420px] overflow-hidden rounded-2xl sm:h-[500px] lg:h-[556px]">
                  <img
                    className="h-full w-full object-cover"
                    src={project.image}
                    alt={project.title}
                  />

                  {isActive && project.date && (
                    <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2 text-[12px] text-white sm:top-6 sm:left-6 sm:right-6 sm:gap-3 sm:text-[14px]">
                      <div className="flex min-h-[40px] items-center gap-2 rounded-lg bg-[#00175BA1] px-3 py-2 sm:min-h-[48px] sm:px-4 sm:py-3">
                        <MdCalendarMonth />
                        <span>{project.date}</span>
                      </div>

                      <div className="flex min-h-[40px] items-center gap-2 rounded-lg bg-[#00175BA1] px-3 py-2 sm:min-h-[48px] sm:px-4 sm:py-3">
                        <IoLocationOutline />
                        <span>{project.location}</span>
                      </div>

                      <div className="flex min-h-[40px] items-center rounded-lg bg-[#00175BA1] px-3 py-2 sm:min-h-[48px] sm:px-4 sm:py-3">
                        <span>{project.area}</span>
                      </div>
                    </div>
                  )}

                  {isActive && project.description && (
                    <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-3 bg-black/30 p-4 text-white backdrop-blur-md sm:gap-4 sm:p-5">
                      <h5 className="text-[20px] sm:text-[24px]">
                        {project.title}
                      </h5>

                      <p className="text-[14px] sm:max-w-[90%] sm:text-[16px]">
                        {project.description}
                      </p>

                      <button className="mt-auto h-[48px] w-full rounded-full border border-white px-5 text-left text-[14px] sm:h-[51px] sm:px-6 sm:text-[16px]">
                        Discuss the project
                      </button>
                    </div>
                  )}

                  {!isActive && (
                    <div className="absolute bottom-0 left-0 right-0 bg-black/30 p-3 text-white backdrop-blur-md sm:p-4">
                      <h5 className="text-[16px] sm:text-[18px]">
                        {project.title}
                      </h5>
                    </div>
                  )}
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </section>
      <section className="w-full px-4 pt-1 pb-10 sm:px-6 lg:px-10 mt-15">
        <div className="mx-auto flex w-full max-w-[1350px] flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="mb-2 max-w-[710px] md:mb-10">
            <h4 className="text-[32px] leading-tight md:text-[44px] text-[#00175B]">
              Services
            </h4>
            <p className="mt-3 text-[16px] md:text-[18px] font-light">
              Discover our wide range of architectural, construction, and
              engineering services designed to meet diverse project needs.
            </p>
          </div>

          <div className="shrink-0">
            <button className="h-[51px] w-full rounded-full border px-6 py-4 transition-colors hover:bg-black hover:text-white sm:w-auto sm:px-8 border-[#00175B]">
              See all projects
            </button>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap lg:flex-nowrap gap-6 justify-center lg:justify-start">
            <img
              className="w-full lg:w-[676px] h-[334px] rounded-xl object-cover"
              src="https://www.bungalowmakers.com/uploads/all/1744715012.webp"
              alt=""
            />

            <div className="bg-[#F1F3FC] w-full sm:w-[326px] h-[334px] rounded-xl px-10 flex flex-col gap-2">
              <div className="flex justify-between w-full items-center mt-5">
                <span className="text-[20px]">02</span>
                <span className="text-[20px]">
                  <GoArrowUpRight />
                </span>
              </div>
              <img
                className="w-[100px] h-[100px]"
                src="https://img.icons8.com/ios_filled/512/4D4D4D/react-native.png"
                alt=""
              />
              <div className="flex flex-col gap-3">
                <span className="text-[#00175B] text-[20px]">
                  Construction Services
                </span>
                <p className="text-[#00175B] text-[16px]">
                  End-to-end construction management and execution...
                </p>
              </div>
            </div>

            <div className="bg-[#F1F3FC] w-full sm:w-[326px] h-[334px] rounded-xl px-10 flex flex-col gap-2">
              <div className="flex justify-between w-full items-center mt-5">
                <span className="text-[20px]">02</span>
                <span className="text-[20px]">
                  <GoArrowUpRight />
                </span>
              </div>
              <img
                className="w-[100px] h-[100px]"
                src="https://img.icons8.com/ios_filled/512/4D4D4D/react-native.png"
                alt=""
              />
              <div className="flex flex-col gap-3">
                <span className="text-[#00175B] text-[20px]">
                  Construction Services
                </span>
                <p className="text-[#00175B] text-[16px]">
                  End-to-end construction management and execution...
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px] mt-7 mx-auto max-w-[1350px]">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="bg-[#F1F3FC] w-full h-[334px] rounded-xl px-10 flex flex-col gap-2 mx-auto"
            >
              <div className="flex justify-between w-full items-center mt-5">
                <span className="text-[20px]">02</span>
                <span className="text-[20px]">
                  <GoArrowUpRight />
                </span>
              </div>
              <img
                className="w-[100px] h-[100px]"
                src="https://img.icons8.com/ios_filled/512/4D4D4D/react-native.png"
                alt=""
              />
              <div className="flex flex-col gap-3">
                <span className="text-[#00175B] text-[20px]">
                  Construction Services
                </span>
                <p className="text-[#00175B] text-[16px]">
                  End-to-end construction management and execution...
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section>
        <div className="mx-auto flex w-full max-w-[1350px] flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="mb-2 max-w-[710px] md:mb-10">
            <h4 className="text-[32px] leading-tight md:text-[44px] text-[#00175B]">
              Blogs
            </h4>
            <p className="mt-3 text-[16px] md:text-[18px] font-light">
              Discover our wide range of architectural, construction, and
              engineering services designed to meet diverse project needs.
            </p>
          </div>

          <div className="shrink-0">
            <button className="h-[51px] w-full rounded-full border px-6 py-4 transition-colors hover:bg-black hover:text-white sm:w-auto sm:px-8 border-[#00175B]">
              See all projects
            </button>
          </div>
        </div>

   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 lg:px-10 max-w-[1400px] mx-auto">
  {/* Карточка 1 */}
  <div className="flex flex-col gap-3 h-full">
    <span className="text-[14px] text-gray-500">JUL 14, 2025</span>
    <img
      className="w-full h-[300px] md:h-[425px] rounded-2xl object-cover"
      src="https://i.pinimg.com/736x/ce/f7/fb/cef7fbc4e95386d96d19b5540ecf592b.jpg"
      alt=""
    />
    <h6 className="text-[18px] font-semibold text-[#00175B]">
      The Future of Sustainable Construction
    </h6>
    <p className="text-[16px] font-light">
      Discover how eco-friendly materials, energy-efficient systems, and
      smart technologies are transforming the construction industry for
      a greener tomorrow
    </p>
  </div>

  {/* Карточка 2 */}
  <div className="flex flex-col gap-3 h-full">
    <span className="text-[14px] text-gray-500">JUL 14, 2025</span>
    <img
      className="w-full h-[300px] md:h-[425px] rounded-2xl object-cover"
      src="https://www.pakitchen.com/wp-content/uploads/2025/03/luxury-home-1500x841.png"
      alt=""
    />
    <h6 className="text-[18px] font-semibold text-[#00175B]">
      The Future of Sustainable Construction
    </h6>
    <p className="text-[16px] font-light">
      Discover how eco-friendly materials, energy-efficient systems, and
      smart technologies are transforming the construction industry for
      a greener tomorrow
    </p>
  </div>

  {/* Карточка 3 */}
  <div className="flex flex-col gap-3 h-full">
    <span className="text-[14px] text-gray-500">JUL 14, 2025</span>
    <img
      className="w-full h-[300px] md:h-[425px] rounded-2xl object-cover"
      src="https://images.homify.com/v1484828331/p/photo/image/1785314/Nettleton_199_Pentagon_1a_Ext_002_Garden_001_al.jpg"
      alt=""
    />
    <h6 className="text-[18px] font-semibold text-[#00175B]">
      The Future of Sustainable Construction
    </h6>
    <p className="text-[16px] font-light">
      Discover how eco-friendly materials, energy-efficient systems, and
      smart technologies are transforming the construction industry for
      a greener tomorrow
    </p>
  </div>
</div>
      </section>
    </div>
  );
};

export default Home;
