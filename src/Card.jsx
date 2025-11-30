import styles from "./Card.module.css"

const Card = ({ imageSrc, imageAlt, bikeName, bikeDescription }) => {
    return(
        <div className={styles.card}>
            <div className={styles.card_image}>
                <img src={imageSrc} alt={imageAlt} />
            </div>
            <div>
                <h2>{bikeName}</h2>
                <p>{bikeDescription}</p>
                <button><a href="#">Read more...</a></button>
            </div>
        </div>
    )
}

export default Card;