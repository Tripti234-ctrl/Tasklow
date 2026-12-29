
interface HeaderProps {
  remainingTasks: number;
}

function Header({ remainingTasks }: HeaderProps) {
  return (
    <header className="header">
      <h1>TaskFlow</h1>

      <p>
        {remainingTasks} tasks remaining
      </p>

      <span>
        Organize your day, one task at a time.
      </span>
    </header>
  );
}

export default Header;
