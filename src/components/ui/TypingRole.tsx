import { useEffect, useMemo, useState } from "react";

type TypingRoleProps = {
  roles: readonly string[];
};

export function TypingRole({ roles }: TypingRoleProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const activeRole = useMemo(() => roles[roleIndex] ?? "", [roleIndex, roles]);

  useEffect(() => {
    const doneTyping = charIndex === activeRole.length;
    const doneDeleting = charIndex === 0;
    const delay = deleting ? 38 : doneTyping ? 1300 : 72;

    const timeout = window.setTimeout(() => {
      if (!deleting && doneTyping) {
        setDeleting(true);
        return;
      }

      if (deleting && doneDeleting) {
        setDeleting(false);
        setRoleIndex((current) => (current + 1) % roles.length);
        return;
      }

      setCharIndex((current) => current + (deleting ? -1 : 1));
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [activeRole.length, charIndex, deleting, roles.length]);

  return (
    <span className="typing-role">
      {activeRole.slice(0, charIndex)}
      <span aria-hidden="true" className="typing-caret" />
    </span>
  );
}
