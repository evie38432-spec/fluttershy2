import s from './Player.module.css';
export default function Eq({ playing }: { playing: boolean }) {
  return <span aria-hidden className={s.eq} data-playing={playing}><i /><i /><i /><i /></span>;
}
