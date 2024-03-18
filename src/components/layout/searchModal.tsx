import React, { useEffect, useRef } from "react";
import { Button } from "../ui/button";
import { motion, AnimatePresence } from "framer-motion";

interface SpotlightSearchProps {
  isOpen: boolean;
  handleClose: () => void;
}

const SpotlightSearch: React.FC<SpotlightSearchProps> = ({
  isOpen,
  handleClose,
}) => {
  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (isOpen) {
      if (searchRef.current !== null) {
        searchRef.current?.focus();
      }
    }
  }, [isOpen]);
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="top-0 left-0 fixed bg-white/10 backdrop-blur-sm w-screen h-screen z-10 flex justify-center"
          onClick={handleClose}
        >
          <motion.div
            className="mt-[20vh] rounded-lg py-6 px-9 flex gap-6 items-center bg-[#18191A] h-24 drop-shadow-lg"
            onClick={(e) => e.stopPropagation()}
            initial={{ translateY: 20, opacity: 0 }}
            animate={{ translateY: 0, opacity: 1 }}
            exit={{ translateY: 20, opacity: 0 }}
            transition={{ duration: 0.1 }}
          >
            <div className="h-11 w-11 bg-white"></div>
            <input
              ref={searchRef}
              className="h-full lg:w-[30vw] border-b border-white/80 focus:border-white bg-transparent focus:outline-none text-lg font-bold placeholder:font-bold"
              placeholder="Type to search"
              type="text"
            />
            <Button>Search</Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SpotlightSearch;
