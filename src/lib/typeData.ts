export type dataSosmed = {
  name: string;
  link: string;
  id: number;
  isPending?: boolean;
  description?: string;
  color?: string;
};

export type ContentProps = {
  data: dataSosmed[];
  modalOpen?: boolean;
//   functionModal?: () => void;
  children?: (item: dataSosmed) => React.ReactNode | undefined;
  modalPicture? : string,

};