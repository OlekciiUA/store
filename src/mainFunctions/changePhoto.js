
export const rightElement = ({ isAnimating, width, setIsAnimating, setOffset }) => {
  if (isAnimating || width === 0) return;
  setIsAnimating(true);
  setOffset((prev) => prev - width);
};

export const leftElement = ({ isAnimating, width, setIsAnimating, setOffset }) => {
  if (isAnimating || width === 0) return;
  setIsAnimating(true);
  setOffset((prev) => prev + width);
};

export const startAutoPlay = ({ autoPlayRef, rightElement }) => {
  if (autoPlayRef.current) {
    clearInterval(autoPlayRef.current);
    autoPlayRef.current = null;
  }

  autoPlayRef.current = setInterval(() => {
    rightElement();
  }, 3000);
};

export const stopAutoPlay = (autoPlayRef) => {
  if (autoPlayRef.current) {
    clearInterval(autoPlayRef.current);
    autoPlayRef.current = null;
  }
};

export const handleDotClick = ({
  index,
  width,
  infinite,
  childrenLength,
  setOffset,
  autoPlayRef,
  resetUnlock,
  isAnimating,
  setIsAnimating,
  numberOfCards,
}) => {
  if (!width || !childrenLength) return;

  let newOffset = -width * index;
  if (infinite) newOffset = -width * (index + numberOfCards);

  setOffset(newOffset);

  if (autoPlayRef.current) {
    clearInterval(autoPlayRef.current);
    autoPlayRef.current = null;
  }

  autoPlayRef.current = setInterval(() => {
    rightElement({ isAnimating, width, setIsAnimating, setOffset });
  }, 3000);

  resetUnlock();
};

export const handleChange = ({ direction, isAnimating, width, setIsAnimating, setOffset, resetUnlock }) => {
  const fn = direction === "left" ? leftElement : rightElement;
  fn({ isAnimating, width, setIsAnimating, setOffset });
  resetUnlock();
};

