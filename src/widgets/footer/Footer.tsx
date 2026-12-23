import FooterLogo from "./FooterLogo";

// reserveBottom: 화면 아래에 떠 있는 지원 바(StickyApplyBar)가 있는 페이지에서만 아래 여백을 더 둔다.
export default function Footer({ reserveBottom = false }: { reserveBottom?: boolean }) {
  return (
    <footer
      className={`overflow-hidden bg-surface pt-12 sm:pt-16 ${
        reserveBottom ? "pb-28" : "pb-6 sm:pb-8"
      }`}
    >
      <div className="mx-auto max-w-wide px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col items-center gap-3 text-center text-xs text-muted sm:flex-row sm:justify-between sm:text-left">
          <p>&copy; {new Date().getFullYear()} 스타트업. All rights reserved.</p>
          <a
            href="https://github.com/School-of-Company"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-fg"
          >
            GitHub
          </a>
        </div>

        <div className="mt-8 sm:mt-10">
          <FooterLogo />
        </div>
      </div>
    </footer>
  );
}
