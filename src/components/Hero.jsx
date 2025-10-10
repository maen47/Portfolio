import React from "react";
import Tilt from "react-parallax-tilt";
import { TypeAnimation } from "react-type-animation";
import { FaInstagram, FaFacebookF, FaGithub } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container grid">
        {/* ฝั่งข้อความ */}
        <div className="hero-left">
          <h3>Hi, its' me</h3>
          <h1>
            <span style={{ color: "#3b82f6", fontWeight: 700 }}>Aphirak</span>
          </h1>

          {/* ✅ typing animation แบบที่คุณต้องการ */}
          <p>
            <span style={{ marginRight: 10 }}>I'm a</span>
            <TypeAnimation
              sequence={[
                "Web Developer", 2000,
                "Backend Developer", 2000,
              ]}
              speed={50}         // ความเร็วพิมพ์
              deletionSpeed={40} // ความเร็วลบ
              repeat={Infinity}  // วนซ้ำ
              wrapper="span"
              cursor={true}      // ให้มีเคอร์เซอร์กระพริบ
            />
          </p>

          <div className="social">
            <a href="https://www.instagram.com/mxncx_14/" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
            <a href="https://web.facebook.com/aphirak.setthasing" target="_blank" rel="noreferrer">
              <FaFacebookF />
            </a>
            <a href="https://github.com/maen47" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>
          </div>
        </div>

        {/* รูปภาพพร้อม tilt */}
        <Tilt
          className="photo-wrap"
          tiltMaxAngleX={15}
          tiltMaxAngleY={15}
          transitionSpeed={2500}
          perspective={1000}
          scale={1.05}
        >
          <img
            className="photo"
            src="https://scontent.fbkk34-2.fna.fbcdn.net/v/t39.30808-1/480271837_2039000856602191_3862147526597298412_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=111&ccb=1-7&_nc_sid=1d2534&_nc_eui2=AeGeUNGSffxLETyQfUXcTRXPNFetyexuXTs0V63J7G5dO9qtPKRVQwrNlRtp5rRhL_Jv8HX8Dae85HSlj_aYJ047&_nc_ohc=tSISnIj-9tMQ7kNvwEMYWNJ&_nc_oc=AdnP_Yi0VfJeSYdsFK15sKpNj9ErPM6kY_g4bpvUTuolxEXKeAPtozB6N8Q5-8fSRJA&_nc_zt=24&_nc_ht=scontent.fbkk34-2.fna&_nc_gid=pW1-YDuA6GNXRaOy5W678w&oh=00_AfeNw6UhsywC2eIavN2Uo_Zjhac7WxAtygbSrt0aCUxSYA&oe=68EE67B0"
            alt="profile"
          />
        </Tilt>
      </div>
    </section>
  );
}
