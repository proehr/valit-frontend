import ColorHash from "color-hash";

const colorHash = new ColorHash({ saturation: 0.5 });

export const getLabelColor = (label: string) => {
  console.log(colorHash.hex(label));
  return colorHash.hex(label);
};
