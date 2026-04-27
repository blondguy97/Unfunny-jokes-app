import jokesArray from "./jokesArray.js";

class JokeGenerator {
  constructor(jokes) {
    this.jokes = jokes;
  }

  getRandomJoke() {
    const randomJokeIndex = Math.floor(Math.random() * this.jokes.length);

    return this.jokes[randomJokeIndex];
  }
}

class RenderJokes {
  constructor(jokeGenerator) {
    this.generator = jokeGenerator;
    this.field = document.querySelector(".board-place  span");
    this.btn = document.querySelector(".board-btn");
    this.bindEvents();
  }

  displayJoke(joke) {
    this.field.textContent = joke;
  }

  bindEvents() {
    this.btn.addEventListener("click", () => {
      const randomJoke = this.generator.getRandomJoke();
      this.displayJoke(randomJoke);
    });
  }
}

const jokeGenerator = new JokeGenerator(jokesArray);
const render = new RenderJokes(jokeGenerator);

render.displayJoke(jokeGenerator.getRandomJoke());
