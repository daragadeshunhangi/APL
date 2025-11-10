import React from "react";
import styles from "./App.css"; // ✅ CSS module import

function Button() {
  return (
    <div>
      <button className={styles.btn}>Click Me</button>
      <p className={styles.msg}>This is a module CSS message!</p>
    </div>
  );
}

export default Button;
