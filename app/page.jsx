"use client";
import React from "react";
import Projects from "./components/Projects";
import Description from "./components/Description";
import SmoothScroll from "./components/SmoothScroll";
import Intro from "./components/Intro";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";


gsap.registerPlugin(ScrollTrigger);

const page = () => {
  return (
    <div>
      <SmoothScroll>
        <main
          className={`bg-[#292929] min-h-screen max-w-screen overflow-x-hidden`}
        >
          <Intro />
          <div className="max-w-360 mx-auto">
            <Description />
            <Projects />
          </div>
        </main>
      </SmoothScroll>
    </div>
  );
};

export default page;
