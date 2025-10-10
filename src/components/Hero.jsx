import { FaInstagram, FaFacebookF, FaGithub } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container grid">
        <div>
          <h1 className="title">
            Hi, its' me <br />
            <b>Aphirak</b> <br />
            I'm a Web Developer
          </h1>
          <p className="subtitle">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga
            fugiat commodi quas cupiditate...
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
        <div className="photo-wrap">
          <img className="photo" src="https://scontent.fbkk34-2.fna.fbcdn.net/v/t39.30808-1/480271837_2039000856602191_3862147526597298412_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=111&ccb=1-7&_nc_sid=1d2534&_nc_eui2=AeGeUNGSffxLETyQfUXcTRXPNFetyexuXTs0V63J7G5dO9qtPKRVQwrNlRtp5rRhL_Jv8HX8Dae85HSlj_aYJ047&_nc_ohc=tSISnIj-9tMQ7kNvwEMYWNJ&_nc_oc=AdnP_Yi0VfJeSYdsFK15sKpNj9ErPM6kY_g4bpvUTuolxEXKeAPtozB6N8Q5-8fSRJA&_nc_zt=24&_nc_ht=scontent.fbkk34-2.fna&_nc_gid=pW1-YDuA6GNXRaOy5W678w&oh=00_AfeNw6UhsywC2eIavN2Uo_Zjhac7WxAtygbSrt0aCUxSYA&oe=68EE67B0" alt="profile" />
        </div>
      </div>
    </section>
  );
}

