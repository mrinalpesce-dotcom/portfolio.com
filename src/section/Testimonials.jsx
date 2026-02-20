import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import w1 from '../assets/w1.PNG';
import w2 from '../assets/w2.PNG';
import m1 from '../assets/m1.PNG';
import m2 from '../assets/m2.PNG';

const testimonials = [
  {
    quote: "Mrinal delivered an outstanding website that exceeded our expectations. The attention to detail and creative animations made our brand stand out in the market.",
    name: "Sarah Johnson",
    role: "CEO, Ink Studio",
    image: w1,
    stars: 5,
  },
  {
    quote: "Working with Mrinal was a fantastic experience. He understood our vision perfectly and built a platform that our users love. Highly recommended!",
    name: "Rahul Sharma",
    role: "CTO, Gamily",
    image: m1,
    stars: 5,
  },
  {
    quote: "The e-commerce site Mrinal built for us boosted our online sales by 60%. His technical skills and design sense are truly impressive.",
    name: "Priya Patel",
    role: "Founder, Hungry Tiger",
    image: w2,
    stars: 5,
  },
  {
    quote: "Mrinal is a rare combination of developer and designer. He takes ownership of projects and always goes above and beyond to deliver excellence.",
    name: "Arjun Mehta",
    role: "Product Manager, TechCorp",
    image: m2,
    stars: 5,
  },
];

const Testimonials = () => {
  const sectionRef = useScrollReveal();

  return (
    <section className="section" id="testimonials" ref={sectionRef}>
      <div className="section-header reveal">
        <p className="section-label">Testimonials</p>
        <h2 className="section-title shimmer-text">What People Say</h2>
        <p className="section-subtitle">
          Hear from the amazing people I've had the pleasure of working with.
        </p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <div className={`testimonial-card reveal stagger-${(index + 1) * 2}`} key={index}>
            <div className="testimonial-stars">
              {'★'.repeat(item.stars)}
            </div>
            <p className="testimonial-quote">"{item.quote}"</p>
            <div className="testimonial-author">
              <img src={item.image} alt={item.name} />
              <div className="testimonial-author-info">
                <h4>{item.name}</h4>
                <p>{item.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
