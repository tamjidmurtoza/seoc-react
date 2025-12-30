import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

const SolutionSliderStyle1 = ({ data }) => {
  const swiperConfig = {
    modules: [Autoplay, Pagination],
    spaceBetween: 30,
    slidesPerView: 3,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    pagination: { clickable: true },
    loop: true,
    breakpoints: {
      1400: {
        slidesPerView: 3,
      },
      1200: {
        slidesPerView: 3,
      },
      992: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 2,
      },
      576: {
        slidesPerView: 1,
      },
    },
  };
  return (
    <Swiper {...swiperConfig} className="solution-swiper">
      {data?.map((solution, index) => (
        <SwiperSlide key={solution.id || index}>
          <div className="images-content-area">
            <div className="img1">
              <img src={solution.imgUrl} alt={solution.title} />
            </div>

            <div className="content-area heading15">
              <Link to={solution.linkUrl}>{solution.title}</Link>
              <div className="space20"></div>
              <p>{solution.desc}</p>
              <div className="space32"></div>
              <Link to={solution.linkUrl} className="readmore">
                {solution.btnText}{" "}
                <i>
                  <Icon icon="fa7-solid:arrow-right" width="16" />
                </i>
              </Link>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default SolutionSliderStyle1;
