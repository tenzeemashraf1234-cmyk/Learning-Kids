import React, { useRef } from "react";
import HTMLFlipBook from "react-pageflip";
import "./Stories.css";

const storiesData = [
  {
    title: "The Brave Little Lion 🦁",
    img: "/Images/lion.png",
    text: "Once upon a time, in the middle of a big jungle, lived a little lion named Leo. Leo was smaller than all the other lions. The other animals often laughed at him, saying he was too tiny to be brave. But Leo had a heart full of courage. One hot afternoon, the jungle animals gathered near the river to drink water. Suddenly, they heard a loud hiss — a giant snake was blocking the path! All the animals stepped back in fear. But Leo remembered what his mother always told him: “Bravery is not about size, it’s about heart.” Taking a deep breath, Leo stepped forward. He let out the loudest roar he could, surprising everyone — even the snake! The snake, startled by the noise, slithered away into the forest. The animals cheered, “Hooray for Leo, the bravest lion!” From that day, nobody teased Leo about his size. They all respected him for his big courage. And little Leo grew up knowing that bravery comes from the heart, not strength.",
  },
  {
    title: "The Clever Rabbit",
    img: "/Images/rab.jpeg",
    text: "Once there was a clever rabbit who loved to play tricks on others. One day, a hungry wolf entered the forest looking for food. The rabbit quickly thought of a plan. He ran around the forest, confusing the wolf at every turn. Finally, the wolf got tired and went away, and the rabbit laughed happily. All the forest animals admired the rabbit’s cleverness.",
  },
  {
    title: "The Kind Elephant 🐘",
    img: "/Images/elephant.jpeg",
    text: "In a large forest, an elephant named Ella loved helping others. One day, a baby deer fell into a river. Ella carefully lifted the deer out with her trunk. All the animals cheered for Ella’s kindness. From then on, they all helped each other, inspired by her generous heart.",
  },
];

function Stories() {
  const book = useRef();

  const pages = [];
  storiesData.forEach((story, index) => {
    const words = story.text.split(" ");
    const half = Math.ceil(words.length / 2);
    const firstHalf = words.slice(0, half).join(" ");
    const secondHalf = words.slice(half).join(" ");

    // LEFT PAGE
    pages.push(
      <div key={`${index}-left`} className="story-page story-page-left">
        <img src={story.img} alt={`Illustration for ${story.title}`} />
        <h2>{story.title}</h2>
        <p>{firstHalf}</p>
      </div>
    );
    // RIGHT PAGE
    pages.push(
      <div key={`${index}-right`} className="story-page story-page-right">
        <p>{secondHalf}</p>
      </div>
    );
  });

  return (
    <div className="stories">
      <h1>📖 Stories & Rhymes</h1>
      <div className="flipbook-wrapper">
        <HTMLFlipBook
          width={450}
          height={600}
          minWidth={300}
          maxWidth={600}
          minHeight={400}
          maxHeight={800}
          maxShadowOpacity={0.5}
          showCover={false}
          ref={book}
          className="storybook"
          aria-label="Interactive storybook with children's stories"
        >
          {pages}
        </HTMLFlipBook>
      </div>
    </div>
  );
}

export default Stories;