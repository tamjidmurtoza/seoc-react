import parser from "html-react-parser";
import ButtonStyle13 from "../../button/ButtonStyle13";
import FunfactStyle1 from "../../utils/FunfactStyle1";
import ButtonStyle17 from "../../button/ButtonStyle17";
import { useRef } from "react";
import { useReveal } from "../../../hooks/useReveal";

const AboutStyle7Type2 = ({ data }) => {
  const { subTitle, title, desc, features, btnText, btnUrl, imgUrl1, stats } =
    data;

  const imgRef = useRef(null);
  // apply reveal hook
  useReveal(imgRef, { xPercent: -100, duration: 1 });

  return (
    <div className="about10-section-area sp1">
      <div className="container">
        <div className="row">
          <div className="col-lg-7 m-auto">
            <div className="about-header text-center heading15">
              {subTitle && <h5>{parser(subTitle)}</h5>}
              {title && <h2 className="text-anime-style-3">{parser(title)}</h2>}
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-4">
            <div className="about-pera-list">
              {desc && (
                <p data-aos="fade-right" data-aos-duration="800">
                  {parser(desc)}
                </p>
              )}
              <div className="space8"></div>

              {features && features.length > 0 && (
                <div data-aos="fade-right" data-aos-duration="1000">
                  <ul>
                    {features.map((feature, index) => (
                      <li key={feature.id || index}>
                        <img src="assets/img/icons/check12.svg" alt="" />
                        {feature.text}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space32"></div>

              {btnText && (
                <div
                  className="btn-area1"
                  data-aos="fade-right"
                  data-aos-duration="1200"
                >
                  <ButtonStyle17 btnText={btnText} btnUrl={btnUrl} />
                </div>
              )}
            </div>
          </div>
          <div className="col-lg-5">
            <div className="about-images reveal" ref={imgRef}>
              <img src={imgUrl1} alt="About" />
            </div>
          </div>
          <div className="col-lg-3">
            <div className="counter-boxarea">
              <div className="row">
                {stats?.counters?.map((counter, index) => (
                  <div
                    className="col-lg-12 col-md-6 col-6"
                    key={index}
                    data-aos="zoom-out"
                    data-aos-duration={800 + index * 100}
                  >
                    <div className="counter-box">
                      <FunfactStyle1
                        value={counter.value}
                        suffix={counter.suffix}
                      />
                      <p>{counter.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutStyle7Type2;
