// // import React from "react";
// // import {
// //   VerticalTimeline,
// //   VerticalTimelineElement,
// // } from "react-vertical-timeline-component";
// // import { motion } from "framer-motion";

// // import "react-vertical-timeline-component/style.min.css";

// // import { styles } from "../styles";
// // import { experiences } from "../constants";
// // import { SectionWrapper } from "../hoc";
// // import { textVariant } from "../utils/motion";

// // const ExperienceCard = ({ experience }) => {
// //   return (
// //     <VerticalTimelineElement
// //       contentStyle={{
// //         background: "#1d1836",
// //         color: "#fff",
// //       }}
// //       contentArrowStyle={{ borderRight: "7px solid  #232631" }}
// //       date={experience.date}
// //       iconStyle={{ background: experience.iconBg }}
// //       icon={
// //         <div className='flex justify-center items-center w-full h-full'>
// //           <img
// //             src={experience.icon}
// //             alt={experience.company_name}
// //             className='w-[60%] h-[60%] object-contain'
// //           />
// //         </div>
// //       }
// //     >
// //       <div>
// //         <h3 className='text-white text-[24px] font-bold'>{experience.title}</h3>
// //         <p
// //           className='text-secondary text-[16px] font-semibold'
// //           style={{ margin: 0 }}
// //         >
// //           {experience.company_name}
// //         </p>
// //       </div>

// //       <ul className='mt-5 list-disc ml-5 space-y-2'>
// //         {experience.points.map((point, index) => (
// //           <li
// //             key={`experience-point-${index}`}
// //             className='text-white-100 text-[14px] pl-1 tracking-wider'
// //           >
// //             {point}
// //           </li>
// //         ))}
// //       </ul>
// //     </VerticalTimelineElement>
// //   );
// // };

// // const Experience = () => {
// //   return (
// //     <>
// //       <motion.div variants={textVariant()}>
// //         <p className={`${styles.sectionSubText} text-center`}>
// //           What I have done so far
// //         </p>
// //         <h2 className={`${styles.sectionHeadText} text-center`}>
// //           Work Experience.
// //         </h2>
// //       </motion.div>

// //       <div className='mt-20 flex flex-col'>
// //         <VerticalTimeline>
// //           {experiences.map((experience, index) => (
// //             <ExperienceCard
// //               key={`experience-${index}`}
// //               experience={experience}
// //             />
// //           ))}
// //         </VerticalTimeline>
// //       </div>
// //     </>
// //   );
// // };

// // export default SectionWrapper(Experience, "work");

import PropTypes from "prop-types"; // Import PropTypes
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";

import "react-vertical-timeline-component/style.min.css";

import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const ExperienceCard = ({ experience }) => {
  return (
    <VerticalTimelineElement
      contentStyle={{
        background: "#1d1836",
        color: "#fff",
      }}
      contentArrowStyle={{ borderRight: "7px solid  #232631" }}
      date={experience.date}
      iconStyle={{ background: experience.iconBg }}
      icon={
        <div className="flex justify-center items-center w-full h-full">
          <img
            src={experience.icon}
            alt={experience.company_name}
            className="w-[60%] h-[60%] object-contain"
          />
        </div>
      }
    >
      <div>
        <h3 className="text-white text-[24px] font-bold">{experience.title}</h3>
        <p
          className="text-secondary text-[16px] font-semibold"
          style={{ margin: 0 }}
        >
          {experience.company_name}
        </p>
      </div>

      <ul className="mt-5 list-disc ml-5 space-y-2">
        {experience.points.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className="text-white-100 text-[14px] pl-1 tracking-wider"
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

// Prop validation for the ExperienceCard component
ExperienceCard.propTypes = {
  experience: PropTypes.shape({
    date: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
    iconBg: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    company_name: PropTypes.string.isRequired,
    points: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
};

// const Experience = () => {
//   return (
//     <>
//       {/* <motion.div variants={textVariant()}>
//         <p className={`${styles.sectionSubText} text-center`}>
//           What I have done so far
//         </p>
//         <h2 className={`${styles.sectionHeadText} text-center`}>
//           Work Experience.
//         </h2>
//       </motion.div> */}

//       <motion.div
//         variants={textVariant(0.2)} // Pass a delay value, e.g., 0.2 seconds
//         viewport={{ once: true, amount: 0 }}
//       >
//         <p className={`${styles.sectionSubText} text-center`}>
//           What I have done so far
//         </p>
//         <h2 className={`${styles.sectionHeadText} text-center`}>
//           Work Experience.
//         </h2>
//       </motion.div>

//       <div className="mt-20 flex flex-col">
//         <VerticalTimeline>
//           {experiences.map((experience, index) => (
//             <ExperienceCard
//               key={`experience-${index}`}
//               experience={experience}
//             />
//           ))}
//         </VerticalTimeline>
//       </div>
//     </>
//   );
// };

import { useState, useEffect } from "react";

const Experience = () => {
  const [headingAnimated, setHeadingAnimated] = useState(false);

  useEffect(() => {
    // Allow rendering of timeline once heading animation finishes
    if (headingAnimated) {
      // Add any post-animation behavior here if needed
    }
  }, [headingAnimated]);

  return (
    <motion.div
      // initial="hidden"
      // animate="show"
      variants={textVariant()}
      onAnimationComplete={() => setHeadingAnimated(true)} // Set state when heading animation completes
    >
      {/* Heading Section */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 50 },
          show: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.6,
              ease: "easeOut",
            },
          },
        }}
        viewport={{ once: true, amount: 0 }}
      >
        <p className={`${styles.sectionSubText} text-center`}>
          What I have done so far
        </p>
        <h2 className={`${styles.sectionHeadText} text-center`}>
          Work Experience.
        </h2>
      </motion.div>

      {/* Render Timeline only after heading animation completes */}
      {headingAnimated && (
        <div className="mt-20 flex flex-col">
          <VerticalTimeline>
            {experiences.map((experience, index) => (
              <ExperienceCard
                key={`experience-${index}`}
                experience={experience}
              />
            ))}
          </VerticalTimeline>
        </div>
      )}
    </motion.div>
  );
};


export default SectionWrapper(Experience, "work");

// import { motion } from "framer-motion";
// import {
//   VerticalTimeline,
// } from "react-vertical-timeline-component";

// import "react-vertical-timeline-component/style.min.css";

// import { styles } from "../styles";
// import { experiences } from "../constants";
// import ExperienceCard from "./ExperienceCard";
// import { textVariant } from "../utils/motion";

// const Experience = () => {
//   return (
//     <>
//       <motion.div variants={textVariant()} viewport={0.5}>
//         <p className={`${styles.sectionSubText} text-center`}>
//           What I have done so far
//         </p>
//         <h2 className={`${styles.sectionHeadText} text-center`}>
//           Work Experience.
//         </h2>
//       </motion.div>

//       <div className="mt-20 flex flex-col">
//         <VerticalTimeline>
//           {experiences.map((experience, index) => (
//             <ExperienceCard
//               key={`experience-${index}`}
//               experience={experience}
//             />
//           ))}
//         </VerticalTimeline>
//       </div>
//     </>
//   );
// };

// export default Experience;
