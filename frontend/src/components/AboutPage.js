import React from "react";
import { useNavigate } from "react-router-dom";
import "./AboutPage.css";

const AboutPage = () => {
  const navigate = useNavigate();
  // const location = useLocation();

  const handleLogout = () => {
    console.log("Logout clicked");
    // Add logout functionality here
  };

  return (
    <div className="second-container">
      <div className="navbar">
        <div className="navbar-left">
          <button onClick={() => navigate("/")}>Home</button>
          <button onClick={() => navigate("/second")}>Text Convert</button>
          <button onClick={() => navigate("/userdetails")}>Profile</button>
          <button onClick={() => navigate("/about")}>About this App</button>
        </div>
        <div className="navbar-right">
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="main-content">
        <h2 className="about-title">About This App</h2>
        <p>
          <strong>
            Welcome to our Nepali-to-Unicode Translation and Pronunciation
            Analysis App!
          </strong>
        </p>
        <p>
          This innovative platform bridges the gap between languages by enabling
          you to convert Nepali text into accurate Unicode translations
          effortlessly. Whether you're learning Nepali or need quick
          translations for communication, this app is designed to be your
          reliable language companion.
        </p>
        <h3>Key Features:</h3>
        <ul>
          <li>
            <strong>Instant Translation:</strong> Simply paste any Nepali text
            into the app, and get accurate Unicode conversions instantly. Enjoy
            seamless compatibility across all platforms and devices!
          </li>
          <li>
            <strong>Pronunciation Analysis:</strong> Once your text is
            translated into Unicode, the app takes it a step further by helping
            you perfect your pronunciation. Record your voice, and the app will
            analyze how well you pronounce the Nepali text, providing:
            <ul>
              <li>Similarity Scores to gauge accuracy.</li>
              <li>Feedback on mispronounced words to improve specific areas.</li>
              <li>Insights like word error rates for detailed evaluation.</li>
            </ul>
          </li>
          <li>
            <strong>Audio Playback:</strong> Listen to an audio version of the
            Nepali text to understand the correct pronunciation before you start
            practicing.
          </li>
        </ul>
        <h3>Who Is It For?</h3>
        <ul>
          <li>
            <strong>Content Creators:</strong> To create Nepali captions, memes,
            or blogs.
          </li>
          <li>
            <strong>Professionals:</strong>For articles, office work, or Nepali
            documents.
          </li>
          <li>
            <strong>General Public:</strong> Anyone wanting an easy way to type
            Nepali digitally.
          </li>
        </ul>
        <h3>Why Choose Us?</h3>
        <p>
          Hey there! Ever struggled with typing Nepali and getting it just right
          for websites or social media? Well, say goodbye to the hassle because
          Our app is here to save the day! It’s like a magical bridge that takes
          your Nepali text and converts it to Unicode faster than you can say "K
          garna khojeko?" Whether you're working on assignments, creating memes
          (because why not?), or just trying to impress your friends with
          flawless Nepali typing, this app's got your back. It's super easy to
          use and makes you look like a pro, even if you're just winging it.
          Ready to unleash your inner Unicode guru? Try it out! 😄
        </p>
        <p>
          Join us on this journey of breaking language barriers and promoting
          meaningful communication through technology!
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
