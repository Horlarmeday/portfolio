import { useContext } from "react";
import "./Contact.css";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import DisplayLottie from "../../components/displayLottie/DisplayLottie";
import Reveal from "../../components/reveal/Reveal";
import email from "../../assets/lottie/email.json?url";
import contactMail from "../../assets/images/contactMailDark.svg";
import { illustration, contactInfo } from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Contact() {
  const { isDark } = useContext(StyleContext);
  return (
    <Reveal>
      <div className="main contact-margin-top" id="contact">
        <div className="contact-div-main">
          <div className="contact-header">
            <h2 className="heading contact-title">{contactInfo.title}</h2>
            <p
              className={
                isDark
                  ? "dark-mode contact-subtitle"
                  : "subTitle contact-subtitle"
              }
            >
              {contactInfo.subtitle}
            </p>
            <div
              className={
                isDark ? "dark-mode contact-text-div" : "contact-text-div"
              }
            >
              {contactInfo.number && (
                <>
                  <a
                    className="contact-detail"
                    href={`tel:${contactInfo.number.replace(/[^+\d]/g, "")}`}
                  >
                    {contactInfo.number}
                  </a>
                  <br />
                  <br />
                </>
              )}
              <a
                className="contact-detail-email"
                href={`mailto:${contactInfo.emailAddress}`}
              >
                {contactInfo.emailAddress}
              </a>
              {contactInfo.location && (
                <p className="contact-location">{contactInfo.location}</p>
              )}
              <br />
              <SocialMedia />
            </div>
          </div>
          <div className="contact-image-div">
            {illustration.animated ? (
              <DisplayLottie
                src={email}
                aspectRatio="16 / 9"
                label="Email illustration"
              />
            ) : (
              <img alt="Man working" src={contactMail} />
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
