import ColorHash from "color-hash";

const colorHash = new ColorHash({ saturation: 1 });

export const getLabelColor = (label: string) => {
  return colorHash.hex(label);
};
