// AboutWithWrapper.jsx (or AboutWithWrapper.tsx)
import About from "./About";
import { SectionWrapper } from "../hoc";

// Wrap the About component with SectionWrapper
const AboutWithWrapper = SectionWrapper(About, "about");

export default AboutWithWrapper;
