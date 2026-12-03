import { siteInfo } from "../../data/siteInfo";
import { formatCurrency } from "../../utilities/formatting";
import styles from "./index.module.css";

export default function AnnouncementBar() {
  return (
    <div className={styles.bar}>
      Free shipping on orders over{" "}
      <strong>{formatCurrency.format(siteInfo.freeShippingFrom).replace(".00", "")}</strong>
    </div>
  );
}
