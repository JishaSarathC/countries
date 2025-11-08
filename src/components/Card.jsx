import React from "react";
import styles from "./Card.module.css";

export default function Card({name, flag, abbr}){
  return(
    <div className={styles.card}>
      <img src={flag} alt={`Flag of ${abbr}`} 
      style={{
        width:"100px",
        height:"100px",
      }} />
      <h2>{name}</h2>
    </div>
  );
}