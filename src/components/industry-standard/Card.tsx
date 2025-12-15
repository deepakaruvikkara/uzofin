import React from "react";
import type { CardItem } from "./CardData";
import "./industry-standard.scss";
import { CircleCheckBig } from "lucide-react";

interface CardProps {
  card: CardItem;
}

const Card: React.FC<CardProps> = ({ card }) => {
  return (
    <div className="item">
      <h3 className="card-title">{card.title}</h3>
      <p className="card-text">
        {card.text}{" "}
        <a href={card.link} className="know-more-link">
          Know more
        </a>
      </p>
      <span className="circle-check-icon ">
        <CircleCheckBig size={48} />
      </span>
    </div>
  );
};

export default Card;
