const benefits = [
  {
    label: "Waktu",
    title: "Selesai dalam 2 menit",
    body: "Delapan pertanyaan pilihan ganda. Tidak ada soal esai yang bikin ragu.",
  },
  {
    label: "Akses",
    title: "Gratis dan tanpa login",
    body: "Kamu tidak perlu membuat akun, dan data tidak disimpan di database.",
  },
  {
    label: "Hasil",
    title: "Tips yang bisa langsung dicoba",
    body: "Setiap tipe belajar punya empat saran untuk membaca, mencatat, dan mengulang materi.",
  },
];

export function Benefits() {
  return (
    <section className="border-t border-line bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16 lg:py-20">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Kenapa coba kuis ini?
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-ink-soft">
            Tiga hal yang membuatnya cepat dicoba, meski jadwal belajarmu padat.
          </p>
        </div>

        <ul className="border-t border-line">
          {benefits.map((benefit) => (
            <li
              key={benefit.label}
              className="grid gap-2 border-b border-line py-6 sm:grid-cols-[7rem_1fr] sm:gap-6"
            >
              <span className="text-sm font-semibold text-brand">
                {benefit.label}
              </span>
              <div>
                <h3 className="text-xl font-bold text-ink">{benefit.title}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-ink-soft">
                  {benefit.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
