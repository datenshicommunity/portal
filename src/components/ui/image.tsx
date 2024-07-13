import NextImage from "next/image";
import React from "react";

const Image = (props: React.ComponentProps<typeof NextImage>) => {
  const { className, onLoadingComplete, alt, ...rest } = props;
  // eslint-disable-next-line jsx-a11y/alt-text
  return (
    <NextImage
      alt={alt}
      onLoad={(img) => img.currentTarget.classList.remove("opacity-0")}
      className={className + " opacity-0 transition-all"}
      {...rest}
    />
  );
};

export default Image;
