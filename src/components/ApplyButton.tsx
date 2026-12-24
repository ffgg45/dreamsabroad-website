export function ApplyButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="w-full cursor-pointer rounded-full bg-[#0755d1] py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#063f9c] hover:shadow-lg active:translate-y-0 active:scale-95">Apply Now</button>
  );
}
