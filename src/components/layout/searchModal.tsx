import React, { useEffect, useRef } from "react";
import { Button } from "../ui/button";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { useStill } from "@/lib/motion";
import { usePathname, useRouter } from "next/navigation";
import { MdSearch } from "react-icons/md";

interface SpotlightSearchProps {
  isOpen: boolean;
  handleClose: () => void;
}

const SpotlightSearch: React.FC<SpotlightSearchProps> = ({ isOpen, handleClose }) => {
  const searchRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [error, setError] = React.useState(false);
  const still = useStill();
  useEffect(() => {
    if (isOpen) {
      if (searchRef.current !== null) {
        searchRef.current?.focus();
      }
    }
  }, [isOpen]);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const searchValue = searchRef.current?.value;
    const pattern = /^[a-zA-Z0-9#]+$/;

    if (!pattern.test(searchValue!)) {
      return setError(true);
    }

    const escapedString = searchValue!.replace(/#/g, "%23");
    handleClose();
    return router.push(`/blog/search?q=${escapedString}`);
  };
  return (
    <form onSubmit={handleSubmit}>
      <MotionConfig reducedMotion={still ? "always" : "never"}>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="top-0 left-0 fixed bg-background/80 w-screen h-screen z-10 flex justify-center"
              onClick={handleClose}
            >
              <motion.div
                className="mt-[20vh] relative rounded-lg py-6 px-9 border border-white/10 bg-card h-fit shadow-2xl"
                onClick={(e) => e.stopPropagation()}
                initial={{ translateY: 20, opacity: 0 }}
                animate={{ translateY: 0, opacity: 1 }}
                exit={{ translateY: 20, opacity: 0 }}
                transition={{ duration: 0.1 }}
              >
                <div className="h-full flex gap-6 items-center">
                  <MdSearch size={32} />
                  <input
                    ref={searchRef}
                    className="h-10 lg:w-[30vw] border-b border-white/80 focus:border-white bg-transparent focus:outline-none text-b2 font-bold placeholder:font-bold"
                    placeholder="Type to search"
                    type="text"
                    onChange={() => setError(false)}
                  />
                  <Button type="submit">Search</Button>
                </div>
                <p
                  className={`ml-14 mt-2 text-b3 text-danger overflow-hidden transition-all duration-300 ${!error ? "max-h-0" : "max-h-5"}`}
                >
                  Only Alphanumeric characters and &apos;#&apos; are allowed
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </form>
  );
};

export default SpotlightSearch;
