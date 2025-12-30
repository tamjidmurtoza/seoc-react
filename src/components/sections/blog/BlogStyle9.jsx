import { Link } from "react-router-dom";
import parser from "html-react-parser";
import { Icon } from "@iconify/react";

const BlogStyle9 = ({ data }) => {
  const { subTitle, title, blogs } = data;

  return (
    <div className="blog10-section-area sp2">
      <div className="container">
        <div className="row">
          <div className="col-lg-9 m-auto">
            <div className="blog4-header text-center heading15">
              {subTitle && (
                <h5 data-aos="fade-up" data-aos-duration="1000">
                  {parser(subTitle)}
                </h5>
              )}
              {title && <h2 className="text-anime-style-3">{parser(title)}</h2>}
            </div>
          </div>
        </div>

        <div className="row">
          {blogs?.map((post, index) => {
            return (
              <div
                key={index}
                className="col-lg-6 col-md-6"
                data-aos="zoom-out"
                data-aos-duration={1000 + index * 200}
              >
                <div className="blog-auhtor-boxarea">
                  <div className="img1">
                    <figure className="image-anime">
                      <img src={post.imgUrl} alt={post.title} />
                    </figure>
                  </div>
                  <div className="space24"></div>
                  <div className="blog-content-area">
                    <ul>
                      <li>
                        <Link to={post.authorLink}>
                          <i>
                            <Icon icon="fa7-solid:circle-user" />
                          </i>
                          {post.author}
                        </Link>
                      </li>
                      <li>
                        <Link to={post.dateLink}>
                          <i>
                            <Icon icon="fa7-solid:calendar-alt" />
                          </i>
                          {post.date}
                        </Link>
                      </li>
                    </ul>
                    <div className="space16"></div>
                    <Link to={post.linkUrl}>{post.title}</Link>
                    <div className="space16"></div>
                    <p>{post.desc}</p>
                    <Link to={post.linkUrl} className="readmore">
                      Learn More
                      <i>
                        <Icon icon="fa7-solid:arrow-right" />
                      </i>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BlogStyle9;
