import Image from "next/image";
import Nav from "../elements/nav";
import { PostOne } from "./Posts/Post1";"./Posts/Post1"
import "./PostMaker"
import NextJsWatermark from "../elements/NextJsWatermark";
import React from "react";
export default function Home() {
  return (
    <div className="flex font-sans flex-col justify-center items-center">
      <Nav activePage="Blog" />
      <div id="HeroImage" className="w-full h-[50vh] items-center justify-center zackBLOGGGGimage m-5"></div>
      <div id="LineBreak" className="flex w-[90%] h-0.5 bg-black rounded justify-center align-center items-center mb-5"></div>
      <PostOne></PostOne>
      {/* <Posts>test</Posts> */}
    </div>
  );
}
