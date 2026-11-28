import { Link } from "react-router";

export default function Button({ children, disabled = false, to, type, onClick }) {
  const base =
    "text-sm inline-block cursor-pointer rounded-full bg-yellow-500 font-semibold tracking-wide uppercase transition-colors hover:bg-yellow-400 focus:bg-yellow-300 focus:ring focus:ring-yellow-300 focus:ring-offset-2 focus:outline-none";

  const styles = {
    primary: base + " px-4 py-3",
    small: base + " px-3 py-2 text-sm",
    secondary:
      "text-sm inline-block text-stone-500 cursor-pointer rounded-full border-2 border-stone-300 bg-transparent font-semibold tracking-wide uppercase transition-colors hover:bg-stone-300 focus:bg-stone-300 focus:ring focus:ring-stone-500 focus:ring-offset-2 focus:outline-none px-4 py-2.5",
    round: base + " px-2.5 py-1 text-sm",
  };

  if (to)
    return (
      <Link to={to} className={styles[type]}>
        {children}
      </Link>
    );

  return (
    <button disabled={disabled} className={styles[type]} onClick={onClick}>
      {children}
    </button>
  );
}
