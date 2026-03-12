"use client";

import Image from "next/image";

export default function About() {
  return (
    <section className="section-wrapper">
      <div className="denim-section">
        <div className="about-grid">
          {/* TEXT */}

          <div>
            <h2 className="section-title">A Glimpse of Me</h2>

            <p className="about-text">
              Currently pursuing a double degree program at BINUS
              University, majoring in Entrepreneurship (Business Creation) and
              Information Systems. Alongside my academic journey, I graduated
              from the RevoU Full-Stack Software Engineering program, where my
              final project was selected as one of the Best 4 projects in the
              cohort. My current focus revolves around exploring the
              intersection between technology, communication, and digital
              strategy. I enjoy understanding how systems work behind the scenes
              and translating business needs into practical and efficient
              digital solutions.
            </p>
          </div>

          {/* PHOTO */}

          <div className="about-photo">
            <Image
              src="/Background/Profile.jpg"
              alt="Ataka Shafia"
              width={220}
              height={220}
              className="photo-frame"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
