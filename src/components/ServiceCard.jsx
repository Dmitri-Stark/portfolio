// // ServiceCard.jsx (or ServiceCard.tsx)
// import { Tilt } from "react-tilt";
// import { motion } from "framer-motion";
// import { fadeIn } from "../utils/motion";

// const ServiceCard = ({ index, title, icon }) => (
//   <Tilt className="xs:w-[250px] w-full">
//     <motion.div
//       variants={fadeIn("right", "spring", index * 0.5, 0.75)}
//       className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
//     >
//       <motion.div
//         options={{
//           max: 45,
//           scale: 1,
//           speed: 450,
//         }}
//         className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col"
//       >
//         <img
//           src={icon}
//           alt="web-development"
//           className="w-16 h-16 object-contain"
//         />

//         <h3 className="text-white text-[20px] font-bold text-center">
//           {title}
//         </h3>
//       </motion.div>
//     </motion.div>
//   </Tilt>
// );

// export default ServiceCard;


// // ServiceCard.jsx (or ServiceCard.tsx)
// import { Tilt } from "react-tilt";
// import { motion } from "framer-motion";
// import { fadeIn } from "../utils/motion";
// import PropTypes from "prop-types"; // Import PropTypes

// const ServiceCard = ({ index, title, icon }) => (
//   <Tilt className="xs:w-[250px] w-full">
//     <motion.div
//       variants={fadeIn("right", "spring", index * 0.5, 0.75)}
//       className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
//     >
//       <motion.div
//         options={{
//           max: 45,
//           scale: 1,
//           speed: 450,
//         }}
//         className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col"
//       >
//         <img
//           src={icon}
//           alt="web-development"
//           className="w-16 h-16 object-contain"
//         />
//         <h3 className="text-white text-[20px] font-bold text-center">
//           {title}
//         </h3>
//       </motion.div>
//     </motion.div>
//   </Tilt>
// );

// // Add prop types validation for 'index', 'title', and 'icon'
// ServiceCard.propTypes = {
//   index: PropTypes.number.isRequired,  // Validate that index is a number
//   title: PropTypes.string.isRequired,  // Validate that title is a string
//   icon: PropTypes.string.isRequired,   // Validate that icon is a string (URL of the icon)
// };

// export default ServiceCard;


// import { Tilt } from "react-tilt";
// import { motion } from "framer-motion";
// import { fadeIn } from "../utils/motion";
// import PropTypes from "prop-types"; // Import PropTypes

// const ServiceCard = ({ index, title, icon }) => (
//   <Tilt className="xs:w-[250px] w-full">
//     <motion.div
//       key={index} // Forces re-trigger of animation whenever 'index' changes
//       variants={fadeIn("right", "spring", index * 0.5, 0.75)} // Define animation variant
//       initial="hidden" // Start hidden
//       animate="show" // Animate to 'show'
//       className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
//     >
//       <motion.div
//         options={{
//           max: 45,
//           scale: 1,
//           speed: 450,
//         }}
//         className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col"
//         animate={{
//           y: ["0px", "-10px", "0px"], // Move the card up and down
//         }}
//         transition={{
//           duration: 3, // Time for one complete cycle
//           ease: "easeInOut", // Smooth easing
//           repeat: Infinity, // Repeat the animation indefinitely
//           repeatType: "loop", // Loop continuously
//         }}
//       >
//         <img
//           src={icon}
//           alt="web-development"
//           className="w-16 h-16 object-contain"
//         />
//         <h3 className="text-white text-[20px] font-bold text-center">
//           {title}
//         </h3>
//       </motion.div>
//     </motion.div>
//   </Tilt>
// );

// // Add prop types validation for 'index', 'title', and 'icon'
// ServiceCard.propTypes = {
//   index: PropTypes.number.isRequired,  // Validate that index is a number
//   title: PropTypes.string.isRequired,  // Validate that title is a string
//   icon: PropTypes.string.isRequired,   // Validate that icon is a string (URL of the icon)
// };

// export default ServiceCard;




import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";
import PropTypes from "prop-types"; // Import PropTypes

// Function to generate a random float range for the translateY property
const getRandomFloat = (min, max) => {
  return (Math.random() * (max - min) + min).toFixed(2); // Random between min and max
};

const ServiceCard = ({ index, title, icon }) => {
  // Generate a random Y range for each card (can be adjusted for more variation)
  const randomTranslateY = getRandomFloat(-5, 10); // Example range from -5px to 10px

  const floatingEffect = {
    animation: `float 3s ease-in-out infinite`,
    animationDelay: `${Math.random() * 2}s`, // Random delay for each card's float animation
    transform: `translateY(${randomTranslateY}px)`,
  };

  // Add the keyframes for the floating animation dynamically
  const styleSheet = document.styleSheets[0];
  styleSheet.insertRule(`
    @keyframes float {
      0% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(${randomTranslateY}px); /* Randomized translateY */
      }
      100% {
        transform: translateY(0);
      }
    }
  `, styleSheet.cssRules.length);

  return (
    <Tilt className="xs:w-[250px] w-full">
      <motion.div
        variants={fadeIn("right", "spring", index * 0.5, 0.75)}
        className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
        style={floatingEffect} // Apply floating animation
      >
        <motion.div
          options={{
            max: 45,
            scale: 1,
            speed: 450,
          }}
          className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col"
        >
          <img
            src={icon}
            alt="web-development"
            className="w-16 h-16 object-contain"
          />
          <h3 className="text-white text-[20px] font-bold text-center">
            {title}
          </h3>
        </motion.div>
      </motion.div>
    </Tilt>
  );
};

// Add prop types validation for 'index', 'title', and 'icon'
ServiceCard.propTypes = {
  index: PropTypes.number.isRequired,  // Validate that index is a number
  title: PropTypes.string.isRequired,  // Validate that title is a string
  icon: PropTypes.string.isRequired,   // Validate that icon is a string (URL of the icon)
};

export default ServiceCard;
