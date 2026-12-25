import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App.jsx';
import { QUESTIONS } from '../src/data/questions.js';
import { RESULT_DISCLAIMER } from '../src/data/results.js';

function renderApp(initialRoute = '/') {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <App />
    </MemoryRouter>
  );
}

describe('Alur aplikasi BelajarPas', () => {
  it('klik Mulai Kuis di landing page membuka /kuis dan menampilkan soal 1', async () => {
    const user = userEvent.setup();
    renderApp('/');

    await user.click(screen.getByRole('link', { name: /Mulai Kuis Gratis/i }));

    expect(screen.getByText(/Pertanyaan 1 dari 8/i)).toBeInTheDocument();
    expect(screen.getByText(QUESTIONS[0].question)).toBeInTheDocument();
  });

  it('klik Lanjut tanpa memilih memunculkan peringatan dan tidak berpindah soal', async () => {
    const user = userEvent.setup();
    renderApp('/kuis');

    await user.click(screen.getByRole('button', { name: /^Lanjut$/i }));

    expect(screen.getByRole('alert')).toHaveTextContent(/Pilih salah satu jawaban/i);
    expect(screen.getByText(/Pertanyaan 1 dari 8/i)).toBeInTheDocument();
  });

  it('klik Kembali di soal 1 kembali ke landing page', async () => {
    const user = userEvent.setup();
    renderApp('/kuis');

    await user.click(screen.getByRole('button', { name: /Kembali/i }));

    expect(
      screen.getByRole('heading', {
        name: /Cari cara belajar yang pas buat kamu/i,
      })
    ).toBeInTheDocument();
  });

  it('menyimpan jawaban saat kembali dan mengganti jawaban lama tanpa menambah skor', async () => {
    const user = userEvent.setup();
    renderApp('/kuis');

    // Soal 1: pilih Visual
    await user.click(
      screen.getByRole('radio', { name: QUESTIONS[0].options[0].label })
    );
    await user.click(screen.getByRole('button', { name: /^Lanjut$/i }));

    // Soal 2: pilih Auditori -> Lanjut ke Soal 3
    await user.click(
      screen.getByRole('radio', { name: QUESTIONS[1].options[1].label })
    );
    await user.click(screen.getByRole('button', { name: /^Lanjut$/i }));
    expect(screen.getByText(/Pertanyaan 3 dari 8/i)).toBeInTheDocument();

    // Kembali dari soal 3 ke soal 2 -> jawaban Auditori tetap terpilih
    await user.click(screen.getByRole('button', { name: /Kembali/i }));
    expect(
      screen.getByRole('radio', { name: QUESTIONS[1].options[1].label })
    ).toHaveAttribute('aria-checked', 'true');

    // Ganti jawaban soal 2 menjadi Kinestetik
    await user.click(
      screen.getByRole('radio', { name: QUESTIONS[1].options[2].label })
    );
    expect(
      screen.getByRole('radio', { name: QUESTIONS[1].options[2].label })
    ).toHaveAttribute('aria-checked', 'true');
    expect(
      screen.getByRole('radio', { name: QUESTIONS[1].options[1].label })
    ).toHaveAttribute('aria-checked', 'false');

    // Jawab sisa soal (soal 2 sudah Kinestetik) dengan pilihan Visual untuk soal 3..8
    await user.click(screen.getByRole('button', { name: /^Lanjut$/i }));
    for (let i = 2; i < QUESTIONS.length; i += 1) {
      await user.click(
        screen.getByRole('radio', { name: QUESTIONS[i].options[0].label })
      );
      await user.click(
        screen.getByRole('button', {
          name: i === QUESTIONS.length - 1 ? /Lanjut ke Form/i : /^Lanjut$/i,
        })
      );
    }

    // Kembali dari form menampilkan soal 8 dengan jawaban masih terpilih
    await user.click(screen.getByRole('button', { name: /Kembali/i }));
    expect(screen.getByText(/Pertanyaan 8 dari 8/i)).toBeInTheDocument();
    expect(
      screen.getByRole('radio', { name: QUESTIONS[7].options[0].label })
    ).toHaveAttribute('aria-checked', 'true');

    // Lanjut lagi ke form, validasi ditolak saat nama hanya spasi & email salah
    await user.click(screen.getByRole('button', { name: /Lanjut ke Form/i }));
    await user.type(screen.getByLabelText(/Nama/i), '   ');
    await user.type(screen.getByLabelText(/Email/i), 'salah-format');
    await user.click(screen.getByRole('button', { name: /Lihat Hasil/i }));

    expect(screen.getByText(/Nama wajib diisi/i)).toBeInTheDocument();
    expect(screen.getByText(/Format email belum benar/i)).toBeInTheDocument();

    // Perbaiki isian dengan spasi di awal/akhir
    await user.clear(screen.getByLabelText(/Nama/i));
    await user.type(screen.getByLabelText(/Nama/i), '  Dina Putri  ');
    await user.clear(screen.getByLabelText(/Email/i));
    await user.type(screen.getByLabelText(/Email/i), '  dina@kampus.ac.id  ');
    await user.click(screen.getByRole('button', { name: /Lihat Hasil/i }));

    // Verifikasi hasil: 7 Visual, 0 Auditori, 1 Kinestetik (total 8)
    expect(screen.getByText('Dina Putri')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Kecenderungan belajarmu: Visual/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Rincian Skor \(Total 8\)/i)).toBeInTheDocument();
    expect(screen.getByText(/7 \/ 8/i)).toBeInTheDocument();
    expect(screen.getByText(/0 \/ 8/i)).toBeInTheDocument();
    expect(screen.getByText(/1 \/ 8/i)).toBeInTheDocument();
    expect(screen.getByText(RESULT_DISCLAIMER)).toBeInTheDocument();

    // Ulangi kuis -> kembali ke soal 1 tanpa jawaban tersisa
    await user.click(screen.getByRole('button', { name: /Ulangi Kuis/i }));
    expect(screen.getByText(/Pertanyaan 1 dari 8/i)).toBeInTheDocument();
    expect(
      screen.getByRole('radio', { name: QUESTIONS[0].options[0].label })
    ).toHaveAttribute('aria-checked', 'false');
  });
});