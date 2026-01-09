export type BookProps = {
  title: String;
  description?: string;
  imageURL?: string;
};

export type BookState = {
  isSwitchOn: boolean;
  imgError: boolean;
};
