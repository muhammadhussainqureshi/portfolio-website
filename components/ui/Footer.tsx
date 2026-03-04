export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#1e1e1e] py-5 bg-black">
      <div
        className="mx-auto flex items-center justify-between"
        style={{ maxWidth: '1120px', paddingInline: 'clamp(24px, 5vw, 80px)' }}
      >
        <p className="text-xs text-[#424245]">
          © {year} Hussain Qureshi
        </p>
        <p className="text-xs text-[#424245]">
          Built with Next.js
        </p>
      </div>
    </footer>
  );
}
