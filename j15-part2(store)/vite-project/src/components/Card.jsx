import React from "react";
import styles from "../css/card.module.css";

// --------------------------------------------------
import { FaBasketShopping } from "react-icons/fa6";
import { TbListDetails } from "react-icons/tb";
import { useBasket } from "../context/Basketcontex";

// --------------------------------------------------

const Card = ({ data }) => {
  //   console.log(data);
  const { id, title, image, category, description, price, rating } = data;

  const x = useBasket();
  console.log(x);

  const baskethandler = () => {
    // console.log("1");
    x.dispatch({ type: "add", payload: data });
  };

  return (
    // <div className={styles.card}>
    //   <img src={image} alt="" />
    //   <p>{title.split(" ").slice(0, 3)}</p>
    //   <p>{price}</p>
    //   <hr />
    //   <div className={styles.dicons}>
    //     <FaBasketShopping className={styles.icons} />
    //     <TbListDetails className={styles.icons} />
    //   </div>
    // </div>
    // ------------------------

    <div className={styles.card}>
      <div className={styles.imageBox}>
        <img src={image} alt={title} />
      </div>

      <div className={styles.cardContent}>
        <span className={styles.category}>{category}</span>

        <h3 className={styles.title}>{title}</h3>

        <p className={styles.description}>
          {description.length > 100
            ? description.slice(0, 100) + "..."
            : description}
        </p>

        <div className={styles.rating}>
          <span>⭐ {rating.rate}</span>
          <span>({rating.count} reviews)</span>
        </div>

        <div className={styles.price}>${price.toFixed(2)}</div>

        <hr />

        <div className={styles.dicons}>
          <button
            className={styles.cartButton}
            title="Add to cart"
            onClick={baskethandler}
          >
            <FaBasketShopping className={styles.icons} />
            Add to Cart
          </button>

          <button className={styles.detailsButton} title="View details">
            <TbListDetails className={styles.icons} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
