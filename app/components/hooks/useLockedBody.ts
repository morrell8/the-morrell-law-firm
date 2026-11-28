// import { useIsomorphicLayoutEffect } from "framer-motion";
// import { useEffect, useState } from "react";

// type UseLockedBodyOutput = [boolean, (locked: boolean) => void];

// export function useLockedBody(initialLocked = false): UseLockedBodyOutput {
//   const [locked, setLocked] = useState(initialLocked);

//   // Do the side effect before render
//   useIsomorphicLayoutEffect(() => {
//     if (!locked) {
//       return;
//     }

//     // Save initial html style
//     const originalOverflow = document.documentElement.style.overflow;
//     const originalPaddingRight = document.documentElement.style.paddingRight;

//     // Lock body scroll by setting overflow on the html element
//     document.documentElement.style.overflow = "hidden";

//     return () => {
//       document.documentElement.style.overflow = originalOverflow;
//       document.documentElement.style.paddingRight = originalPaddingRight;
//     };
//   }, [locked]);

//   // Update state if initialValue changes
//   useEffect(() => {
//     if (locked !== initialLocked) {
//       setLocked(initialLocked);
//     }
//   }, [initialLocked]);

//   return [locked, setLocked];
// }

// export default useLockedBody;
