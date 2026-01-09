import React, { useState } from "react";
import "./App.css";
import Book from "./components/Book/Book";
import { Button } from "@mui/material";
import { BookProps } from "./components/Book/types";

const books = [
  {
    title: "title",
    description: "test test test test test test test test",
    imageURL:
      "https://images.pexels.com/photos/2099691/pexels-photo-2099691.jpeg?cs=srgb&dl=book-education-knowledge-2099691.jpg&fm=jpg",
  },
  {
    title: "title",
    description: "test test test test test test test test",
    imageURL:
      "https://images.pexels.com/photos/2099691/pexels-photo-2099691.jpeg?cs=srgb&dl=book-education-knowledge-2099691.jpg&fm=jpg",
  },
  {
    title: "title",
    description: "test test test test test test test test",
    imageURL:
      "https://images.pexels.com/photos/2099691/pexels-photo-2099691.jpeg?cs=srgb&dl=book-education-knowledge-2099691.jpg&fm=jpg",
  },
  {
    title: "title",
    description: "test test test test test test test test",
    imageURL:
      "https://images.pexels.com/photos/2099691/pexels-photo-2099691.jpeg?cs=srgb&dl=book-education-knowledge-2099691.jpg&fm=jpg",
  },
  {
    title: "title",
    description: "test test test test test test test test",
    imageURL:
      "https://images.pexels.com/photos/209691/pexels-photo-2099691.jpeg?cs=srgb&dl=book-education-knowledge-2099691.jpg&fm=jpg",
  },
];

function App() {
  const [state, setState] = useState<{ books: BookProps[] }>({ books });

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setState((prevState) => ({
      books: [
        ...prevState.books,
        {
          title: "title",
          // description: "test test test test test test test test",
        },
      ],
    }));
  };

  return (
    <div className="App">
      <div className="title">
        <h1>List of books</h1>
      </div>
      <div className="booksContainer">
        {state.books.map((book, index) => (
          <Book key={index} {...book} />
        ))}
      </div>
      <div className="buttonContainer">
        <Button onClick={handleClick} variant="outlined">
          Add a book
        </Button>
      </div>
    </div>
  );
}

export default App;
