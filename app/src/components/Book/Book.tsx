import { ChangeEvent, SyntheticEvent, useState } from "react";
import styles from "./styles.module.css";
import Switch from "@mui/material/Switch";
import { BookProps, BookState } from "./types";

const Book = ({ title, description, imageURL }: BookProps) => {
  const [state, setState] = useState<BookState>({
    isSwitchOn: true,
    imgError: false,
  });
  const imgPlaceholder =
    "https://static.vecteezy.com/system/resources/thumbnails/044/280/984/small/stack-of-books-on-a-brown-background-concept-for-world-book-day-photo.jpg";

  const handleSwitchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setState((prevState) => ({
      ...prevState,
      isSwitchOn: event.target.checked ? true : false,
    }));
  };

  const handleImgError = (event: SyntheticEvent<HTMLImageElement, Event>) => {
    setState((prevState) => ({
      ...prevState,
      imgError: true,
    }));
  };

  return (
    <div className={styles.container}>
      <div className={styles.title}>
        <div>{title}</div>
        <Switch checked={state.isSwitchOn} onChange={handleSwitchChange} />
      </div>
      <div>
        <div>
          {state.isSwitchOn
            ? description
              ? description
              : "No description provided"
            : ""}
        </div>
      </div>
      {imageURL && !state.imgError ? (
        <img
          src={imageURL ? imageURL : imgPlaceholder}
          alt="Book"
          onError={handleImgError}
        />
      ) : (
        <div className={styles.imagePlaceholder}>Image not available</div>
      )}
    </div>
  );
};

export default Book;
