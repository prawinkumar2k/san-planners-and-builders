import React, { useContext, useEffect, useRef } from "react";
import { Dcontext } from "../../context/DataContext";

function TestSlider() {

  const { clientFeedback } = useContext(Dcontext);

  console.log(clientFeedback)

  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;

    // Clone the slides for seamless looping
    const cloneSlides = [...slider.children].map((slide) =>
      slide.cloneNode(true)
    );
    cloneSlides.forEach((slide) => slider.appendChild(slide));
  }, [clientFeedback]);

  return (
      <div className="slider-container">
          <div className="sliders" ref={sliderRef}>
          {clientFeedback.map((review, i) => (
            <div className="testimonials-card" key={i}>
              <div className="testimonials-img-container d-flex justify-content-center align-items-center">
                <img
                  className="testimonials-img"
                  src={`https://ui-avatars.com/api/?name=${review.imgname}&background=36BCFA&color=072e4a`}
                  alt={review.title}
                />
              </div>
              <div className="mt-4">
                  <div className="mb-2 text-center">
                      <h3 className="text-primary m-0">{review.name}</h3>
                    <h4 className="display-6 fs-5">{review.project}</h4>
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
                <p className="fs-5">{review.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
  );
}

export default TestSlider;
