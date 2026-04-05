import { useState, useEffect, useRef } from "react";
import "./App.css";
import bgMusic from "./honeybunny.mpeg";

import hello from "./hello.gif";
import ididamistake from "./ididamistake.png";
import dontyousppeak from "./dontyousppeak.png";
import noo from "./noo.png";
import babe1 from "./babe1.png";
import babe2 from "./babe2.png";
import sorry1 from "./sorry1.png";
import didyouaccpt from "./didyouaccpt.png";
import whatshouldido from "./whatshouldido.png";
import ohno from "./ohno.png";
import letmeeat from "./letmeeat.png";
import seemyface from "./seemyface.png";
import nowwhattodo from "./nowwhattodoo.gif";
import babee1 from "./babee1.gif";
import babee2 from "./babee2.gif";
import iloveu1 from "./iloveu1.gif";
import iknowyouwont from "./iknowyouwont.gif";
import seeiamsopoor from "./seeiamsopoor.gif";
import whatyouaregonnachoose from "./whatyouaregonnachoose.png";
import areyougonnachoseno from "./areyougonnachoseno.png";
import Seriously from "./Seriously.png";
import trytry1 from "./trytry1.gif";
import trytry2 from "./trytry2.gif";
import trytry3 from "./trytry3.gif";
import trytry4 from "./trytry4.gif";
import trytry5 from "./trytry5.gif";
import trytry6 from "./trytry6.gif";
import trytry7 from "./trytry7.gif";
import finally_ from "./finally.png";
import hugg1 from "./hugg1.png";
import dontseemelikethat from "./dontseemelikethat.png";
import umma from "./umma.png";
import shy1 from "./shy1.png";
import shy2 from "./shy2.png";
import youaremin1 from "./youaremin1.png";
import iamyours from "./iamyours.png";

const trytryImgs = [trytry1, trytry2, trytry3, trytry4, trytry5, trytry6, trytry7];
const randomTrytry = () => trytryImgs[Math.floor(Math.random() * trytryImgs.length)];

const S = {
  HUGG1: 23,
  WHATSHOULDIDO: 8,
  SEEMYFACE: 11,
  TRYTRY: 21,
  LETMEEAT: 10,
  AREYOUGONNACHOSENO: 19,
  SERIOUSLY: 20,
  FINALLY: 22,
};

export default function App() {
  const [index, setIndex] = useState(0);
  const [returnTo, setReturnTo] = useState(null);
  const [noPos, setNoPos] = useState({ top: 10, left: 200 });
  const [noSize, setNoSize] = useState(15);
  const [noMoved, setNoMoved] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [catchCount, setCatchCount] = useState(0);
  const [trytryImg, setTrytryImg] = useState(randomTrytry);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = 0.5;
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (playing) { audio.pause(); setPlaying(false); }
    else { audio.play(); setPlaying(true); }
  };

  const resetNo = () => { setNoPos({ top: 10, left: 200 }); setNoSize(15); setNoMoved(false); setCatchCount(0); };
  const goTo = (i) => { resetNo(); setIndex(i); };

  const slides = [
    { img: hello,                 text: "Hey... 🥺",                           type: "auto",   btn: "Hey! 👀" },
    { img: ididamistake,          text: "I know I did a mistake...",            type: "auto",   btn: "Go on..." },
    { img: dontyousppeak,         text: "Why don't you speak to me? 😔",       type: "auto",   btn: "..." },
    { img: noo,                   text: "Please don't ignore me 😭",           type: "auto",   btn: "Next" },
    { img: babe1,                 text: "Babe... 🥺",                          type: "auto",   btn: "Next" },
    { img: babe2,                 text: "Babe please listen to me 💕",         type: "auto",   btn: "Fine..." },
    { img: sorry1,                text: "I am so so sorry 😢",                 type: "auto",   btn: "Next" },
    { img: didyouaccpt,           text: "Did you accept my sorry? 🥺",         type: "choice", yes: "Yes 💖",       no: "No 😤",            onYes: S.HUGG1,              onNo: S.WHATSHOULDIDO },
    { img: whatshouldido,         text: "What should I do now... 😞",          type: "auto",   btn: "Next" },
    { img: ohno,                  text: "Oh no oh no oh no 😱",                type: "auto",   btn: "Next" },
    { img: letmeeat,              text: "Wait, I'm hungry! Can you wait? 🍱",        type: "choice", yes: "Okay 😒",      no: "No 😤",            onYes: S.SEEMYFACE,          onNo: S.TRYTRY,   returnTo: S.LETMEEAT },
    { img: seemyface,             text: "See my face... look at me 🥺",        type: "auto",   btn: "Next" },
    { img: nowwhattodo,           text: "Now what to do... 😩",                type: "auto",   btn: "Next" },
    { img: babee1,                text: "Babeeee 🥺🥺",                        type: "auto",   btn: "Next" },
    { img: babee2,                text: "Babeeee please 💕",                   type: "auto",   btn: "Next" },
    { img: iloveu1,               text: "I love you so much 💖",               type: "auto",   btn: "Next" },
    { img: iknowyouwont,          text: "I know you won't forgive easily...",  type: "auto",   btn: "Next" },
    { img: seeiamsopoor,          text: "See How cute I'm",     type: "auto",   btn: "Yeah.." },
    { img: whatyouaregonnachoose, text: "What are you gonna choose? 🤔",       type: "choice", yes: "Forgive 💖",   no: "Never 😤",         onYes: S.AREYOUGONNACHOSENO, onNo: S.AREYOUGONNACHOSENO, moveNo: true },
    { img: areyougonnachoseno,    text: "Are you really tried choose No?? 😱", type: "auto",   btn: "Yes..😅" },
    { img: Seriously,             text: "Seriously?? 😤",                      type: "choice", yes: "Okay fine 💕", no: "Yes seriously 😤", onYes: S.FINALLY,            onNo: S.TRYTRY,   returnTo: S.SERIOUSLY },
    { img: trytryImg,             text: "Try try... please 🙏",                type: "tryslide" },
    { img: finally_,              text: "Finally will you forgive me? 🥺",     type: "choice", yes: "YES 💖💖",     no: "Okay fine 💖",          onYes: S.HUGG1,              onNo: S.HUGG1 },
    { img: hugg1,                 text: "Yay!! Hugggg 🤗💕",                   type: "auto",   btn: "Next" },
    { img: dontseemelikethat,     text: "Don't see me like that 😳",           type: "auto",   btn: "Next" },
    { img: umma,                  text: "Umma 😘💕",                           type: "auto",   btn: "Next" },
    { img: shy1,                  text: "Hehe 🙈",                             type: "auto",   btn: "Next" },
    { img: shy2,                  text: "Okay I'm shy now 😳",                 type: "auto",   btn: "Next" },
    { img: youaremin1,            text: "You are mine forever 💖",             type: "auto",   btn: "Next" },
    { img: iamyours,              text: "And I am yours always 💕✨",          type: "end" },
  ];

  const slide = slides[index];

  const handleYes = () => {
    if (slide.onYes !== undefined) goTo(slide.onYes);
    else goTo(index + 1);
  };

  const handleNo = () => {
    const newImg = randomTrytry();
    setTrytryImg(newImg);
    if (slide.returnTo !== undefined) setReturnTo(slide.returnTo);
    if (slide.onNo !== undefined) goTo(slide.onNo);
  };

  const handleTryNext = () => {
    resetNo();
    if (returnTo !== null) {
      const dest = returnTo;
      setReturnTo(null);
      setIndex(dest);
    } else {
      setIndex(S.FINALLY);
    }
  };

  const runAway = (e) => {
    e.preventDefault();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    setNoPos({
      top: 20 + Math.random() * (vh - 100),
      left: 10 + Math.random() * (vw - 130),
    });
    setNoMoved(true);
  };

  return (
    <div className="bg">
      <audio ref={audioRef} src={bgMusic} loop />
      <button className="music-btn" onClick={toggleMusic}>{playing ? "🔊" : "🔇"}</button>
      <Hearts />
      <div className="card">
        <img src={slide.img} alt="" className="sticker" />
        <div className="msg-box"><p className="msg">{slide.text}</p></div>

        {slide.type === "auto" && (
          <button className="yes-btn" onClick={() => goTo(index + 1)}>{slide.btn}</button>
        )}

        {slide.type === "choice" && (
          <div className={slide.moveNo ? "btn-area" : "btn-area-static"}>
            <button className="yes-btn" onClick={handleYes}>{slide.yes}</button>
            {slide.moveNo ? (
              <button
                className="no-btn"
                style={{ fontSize: noSize, top: noPos.top, left: noPos.left, position: "fixed", zIndex: 999 }}
                onMouseEnter={runAway}
                onTouchStart={runAway}
              >
                {slide.no}
              </button>
            ) : (
              <button className="no-btn-static" onClick={handleNo}>{slide.no}</button>
            )}
          </div>
        )}

        {slide.type === "tryslide" && (
          <button className="yes-btn" onClick={handleTryNext}>Try again 🙏</button>
        )}

        {slide.type === "end" && (
          <div className="end-burst">💖 I am yours always 💖<br />🎊💕🎊💕🎊</div>
        )}

        <div className="dots">
          {slides.map((_, i) => (
            <span key={i} className={`dot ${i === index ? "active" : ""}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Hearts() {
  const emojis = ["❤️", "💕", "💖", "🌸", "✨", "💗"];
  return (
    <div className="hearts">
      {Array.from({ length: 15 }).map((_, i) => (
        <span key={i} className="heart" style={{
          left: `${(i * 7) % 100}vw`,
          animationDelay: `${(i * 0.4) % 6}s`,
          animationDuration: `${4 + (i % 4)}s`,
        }}>
          {emojis[i % emojis.length]}
        </span>
      ))}
    </div>
  );
}
