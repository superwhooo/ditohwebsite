import styles from "./NoticeBoard.module.css";
import PageHero from "@/components/PageHero/PageHero";


const notes = [
  "We don't follow trends.\nWe follow questions.",
  "Good design is invisible.\nGreat design is inevitable.",
  "Ideas are easy.\nExecution is where we play.",
  "Work in progress.\nAlways.",
  "Stay curious.\nStay kind.\nDo good work.",
  "Details create the difference.",
  "Observe.\nQuestion.\nUnderstand.",
  "Built on curiosity.",
  "Built on craft.",
  "Built on collaboration.",
  "Built on conviction.",
  "Thanks for being here."
];

export default function NoticeBoard() {
  return (
    <div className={styles.board}>
      {notes.map((note, index) => (
        <div key={index} className={styles.note}>
          {note}
        </div>
      ))}
    </div>
  );
}