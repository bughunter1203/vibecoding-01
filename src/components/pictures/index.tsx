"use client";

import Image from "next/image";
import styles from "./styles.module.css";
import Selectbox from "@/commons/components/selectbox";

// Mock 사진 데이터
interface PictureCard {
  id: number;
  imagePath: string;
}

const mockPictures: PictureCard[] = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  imagePath: "/images/dog-1.jpg",
}));

export default function Pictures() {
  return (
    <div className={styles.pictures}>
      {/* Gap1: 1168 * 32 */}
      <div className={styles.gap1} />

      {/* Filter: 1168 * 48 */}
      <div className={styles.filter}>
        <Selectbox
          variant="primary"
          size="medium"
          theme="light"
          className={styles.selectbox}
        >
          <option value="default">기본</option>
        </Selectbox>
      </div>

      {/* Gap2: 1168 * 42 */}
      <div className={styles.gap2} />

      {/* Main: 1168 * 6760 */}
      <div className={styles.main}>
        <div className={styles.pictureGrid}>
          {mockPictures.map((picture) => (
            <div key={picture.id} className={styles.pictureCard}>
              <Image
                src={picture.imagePath}
                alt={`강아지 사진 ${picture.id}`}
                width={640}
                height={640}
                className={styles.pictureImage}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
