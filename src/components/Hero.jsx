import React from "react";

const Hero = ({ className = "" }) => {
  return (
    <section id="hero" className={className}>
      <h1 className="max-w-[880px] text-3xl font-medium leading-tight tracking-tight md:text-[44px]">
        I’m a technical artist. I write shaders, build procedural tools and work
        out why scenes run slowly.
      </h1>
      <p className="mt-6 max-w-xl text-neutral-lighter">
        Studying game development at UCNL, mostly working in Unreal Engine 5.
      </p>
    </section>
  );
};

export default Hero;
