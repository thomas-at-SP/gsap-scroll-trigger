import { gsap } from "gsap";
// import { _numWithUnitExp } from "gsap/gsap-core";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.create({
  trigger: ".box",
  start: "top 80%",
  end: "top 30%",
  markers: true,
  toggleClass: "box-black",

  onEnter: () => alert("Enter zone while moving forward"),
  onLeave: () => alert("Leave zone while moving forward"),
  onEnterBack: () => alert("Enter zone while moving backward"),
  onLeaveBack: () => alert("Leave zone while moving backward"),
})
