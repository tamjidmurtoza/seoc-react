import parser from "html-react-parser";
import SolutionSliderStyle1 from "../../slider/SolutionSliderStyle1";
import FunfactStyle1 from "../../utils/FunfactStyle1";

const SolutionStyle2 = ({ data }) => {
  const { subTitle, title, stats, solutions } = data;

  return (
    <div className="solution-section-slider-area sp1">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="soluion-header heading15">
              <div className="main-content">
                {subTitle && <h5>{parser(subTitle)}</h5>}
                {title && (
                  <h2 className="text-anime-style-3">{parser(title)}</h2>
                )}
              </div>

              {/* Stats Area */}
              <div className="auhtor-area">
                <div className="img1">
                  <img src={stats?.authorImg} alt="Author" />
                </div>
                <div className="content">
                  <FunfactStyle1 value={stats?.value} suffix={stats?.suffix} />
                  <p>{stats?.label}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-12">
            <div className="solution-slider-area">
              <SolutionSliderStyle1 data={solutions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolutionStyle2;
