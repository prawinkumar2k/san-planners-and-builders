import React, { useRef } from "react";
import useApi from "../../hooks/useApi";
import ApiStatus from "./ApiStatus";

function TestSlider() {

  const { data, loading, error } = useApi("/api/testimonials");
  // The list is rendered twice for seamless looping
  const slides = data ? [...data, ...data] : [];

  const sliderRef = useRef(null);

  const animationPause = () => {
    sliderRef.current.style.animationPlayState = "paused";
  }

  const runAnimation = () => {
    sliderRef.current.style.animationPlayState = "running";
  }

  if (!data) return <ApiStatus loading={loading} error={error} />;

  return (
      <div className="slider-container">
          <div className="sliders" ref={sliderRef} onTouchStart={animationPause} onTouchCancel={runAnimation} onTouchEnd={runAnimation} onMouseOver={animationPause} onMouseOut={runAnimation}>
          {slides.map((review, i) => (
            <div className="testimonials-card" key={i}>
              <div className="testimonials-img-container d-flex justify-content-center align-items-center">
                <img
                  className="testimonials-img my-3"
                  src={`https://ui-avatars.com/api/?name=${review.imgname}&background=36BCFA&color=072e4a`}
                  alt={review.title}
                />
              </div>
                  <div className="text-center">
                      <h3 className="text-primary my-2">{review.name}</h3>
                      <h4 className="display-6 fs-5 my-2 fw-bold">{review.project}</h4>
                    {/* <span className="text-warning fs-4">
                      {(() => {
                        let stars = [];
                        for (let i = 1; i <= 5; i++) {
                          if (review.rating >= i) {
                            stars.push(
                              <i key={i} className="bi bi-star-fill"></i>
                            );
                          } else {
                            stars.push(<i key={i} className="bi bi-star"></i>);
                          }
                        }
                        return stars;
                      })()}
                    </span> */}
                </div>
                <p className=" m-0"><i className="bi bi-quote"></i>{review.message}<i className="bi bi-quote quote-icon-end"></i></p>
            </div>
          ))}
        </div>
      </div>
  );
}

export default TestSlider;
