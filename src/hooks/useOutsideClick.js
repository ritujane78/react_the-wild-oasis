import { useEffect, useRef } from "react";

export function useOutsideClick({ callback }) {
  const ref = useRef();
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        callback();
      }
    };
    document.addEventListener("click", handleClickOutside, true);
    
    return () => {
      document.removeEventListener('click', handleClickOutside, true);
    }
  }, [callback]);

  return ref;
}
