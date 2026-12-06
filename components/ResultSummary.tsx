'use client';

import React, { useMemo } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  History,
  Lock,
  Sparkles,
} from 'lucide-react';
import { getStages, getUserDayInfo } from '@/lib/api';
import { useApp } from '@/context/AppContext';
import { CountUpNumber, ProgressRing } from '@/components/AnimatedMetric';

export function ResultSummary() {
  const { session, progress, openAnxietyDialog, enterWebApp } = useApp();

  const stages = getStages();

  const completedStagesCount = progress?.completedStageIds.length ?? 0;
  const totalStagesCount = stages.length; // 3 Level
  const stageProgressPct = Math.round(
    (completedStagesCount / Math.max(1, totalStagesCount)) * 100
  );

  const dayInfo = useMemo(() => {
    void progress?.simulatedDayOffset;
    void progress?.firstLoginAt;
    return getUserDayInfo(session?.id ?? 'guest');
  }, [session?.id, progress?.simulatedDayOffset, progress?.firstLoginAt]);

  // Pre-test hanya digunakan untuk status penyelesaian (skor awal disembunyikan dari tampilan)
  const initialPretestAnxiety = progress?.initialPretestAnxiety;
  const initialPretestQuiz = progress?.initialPretestQuiz;
  const posttestAnxiety = progress?.posttestAnxiety;
  const posttestQuiz = progress?.posttestQuiz;
  const visibleHistory = (progress?.testHistory || []).filter(
    (item) =>
      item.category !== 'pretest-kecemasan' &&
      item.category !== 'pretest-materi'
  );

  const isPretestComplete = Boolean(initialPretestAnxiety && initialPretestQuiz);
  const isPosttestComplete = Boolean(posttestAnxiety && posttestQuiz);

  return (
    <div className="space-y-6 rounded-[28px] border border-pink-100 bg-surface p-5 shadow-pink-soft sm:p-8">
      {/* Header Hasil Saya di Dashboard */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-pink-100 pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FBEDF1] px-3 py-1 text-xs font-bold text-[#C84B71] mb-1.5">
            <Award className="h-3.5 w-3.5" />
            <span>Rapor Evaluasi &bull; Hasil Saya</span>
          </div>
          <h3 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
            Hasil Saya — {session?.name ?? 'Ibu'}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-ink-muted leading-relaxed">
            Ringkasan nilai Post-Test Tahap Akhir (Hari ke-7) untuk Skrining EPDS (10 Pertanyaan) &amp; Pemahaman Materi (20 Pertanyaan).
          </p>
        </div>

        <div className="flex items-center gap-3.5 rounded-[24px] border border-green-100 bg-green-50 px-5 py-3">
          <ProgressRing
            percentage={stageProgressPct}
            size={54}
            trackColor="#E4EAC9"
            progressColor="#56632A"
            label={`Total progres ${stageProgressPct}%`}
          />
          <div>
            <span className="block text-xs font-semibold text-green-700">
              Progres 3 Level
            </span>
            <span className="font-heading text-2xl font-bold text-ink">
              <CountUpNumber value={stageProgressPct} suffix="%" />
            </span>
          </div>
        </div>
      </div>

      {/* =====================================================================
          0. KARTU NILAI ASESMEN EPDS (TANPA KRITERIA / ANALISIS / REKOMENDASI)
         ===================================================================== */}
      <section aria-labelledby="pass-result-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4
            id="pass-result-heading"
            className="font-heading text-base sm:text-lg font-bold text-[#2A2D22] flex items-center gap-2"
          >
            <ClipboardCheck className="h-5 w-5 text-[#C84B71]" />
            <span>Skrining EPDS (10 Pertanyaan)</span>
          </h4>

          {!isPretestComplete && (
            <button
              type="button"
              onClick={() => openAnxietyDialog('pretest')}
              className="btn-pill inline-flex items-center gap-1.5 rounded-full bg-[#C84B71] hover:bg-[#b23b60] px-4 py-1.5 text-xs font-bold text-white shadow-2xs cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Kerjakan Pre-Test Awal</span>
            </button>
          )}
        </div>

        {posttestAnxiety ? (
          <div className="rounded-[24px] border-2 border-[#F5DCE4] bg-[#FFFDFE] p-5 sm:p-6 shadow-[0_6px_24px_rgba(200,75,113,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#C84B71]">
                NILAI SKRINING EPDS (POST-TEST HARI KE-7)
              </span>
              <p className="mt-1 text-xs text-[#5F5B5D]">
                Selesai pada:{' '}
                {new Date(posttestAnxiety.completedAt).toLocaleDateString(
                  'id-ID',
                  {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  }
                )}
              </p>
            </div>

            <div className="flex items-baseline gap-1.5">
              <span className="font-heading text-4xl sm:text-5xl font-black text-[#2A2D22]">
                <CountUpNumber value={posttestAnxiety.totalScore} />
              </span>
              <span className="text-lg font-bold text-[#8C8896]">
                / {posttestAnxiety.maxScore}
              </span>
            </div>
          </div>
        ) : isPretestComplete ? (
          <div className="rounded-[22px] border border-[#C5D49B] bg-[#F7F9F2] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#56632A]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Pre-Test Awal Telah Tersimpan (1x Pengerjaan)</span>
              </span>
              <p className="text-xs text-[#5F5B5D] leading-relaxed">
                Jawaban Pre-Test awal telah direkam untuk keperluan evaluasi penelitian. Nilai evaluasi akhir akan muncul di halaman ini setelah Bunda menyelesaikan Post-Test pada Hari ke-7.
              </p>
            </div>
            {dayInfo.unlocked.posttestAnxiety ? (
              <button
                type="button"
                onClick={() => openAnxietyDialog('posttest')}
                className="btn-pill shrink-0 inline-flex items-center gap-1.5 bg-[#C84B71] hover:bg-[#b23b60] px-4 py-2 text-xs font-bold text-white shadow-2xs cursor-pointer"
              >
                <span>Kerjakan Post-Test Hari ke-7</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => enterWebApp('materi')}
                className="btn-pill shrink-0 inline-flex items-center gap-1.5 border border-[#C5D49B] bg-white px-4 py-2 text-xs font-bold text-[#56632A] hover:bg-[#F5F8EB] cursor-pointer"
              >
                <span>Lanjutkan Materi Belajar</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ) : (
          <div className="rounded-[22px] border border-dashed border-pink-200 bg-[#FFF9FB] p-6 text-center space-y-3">
            <p className="text-sm font-bold text-[#2A2D22]">
              Yuk, Kerjakan Pre-Test Awal (EPDS 10 Pertanyaan &amp; Pemahaman 20 Pertanyaan)! ❤️
            </p>
            <p className="text-xs text-[#5F5B5D] max-w-xl mx-auto">
              Pre-Test dilakukan 1 kali di awal sebelum memulai pembelajaran.
            </p>
            <button
              type="button"
              onClick={() => openAnxietyDialog('pretest')}
              className="btn-pill inline-flex items-center gap-2 bg-[#C84B71] hover:bg-[#b23b60] px-5 py-2.5 text-xs font-bold text-white shadow-2xs cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span>Mulai Pre-Test Awal Sekarang</span>
            </button>
          </div>
        )}
      </section>

      {/* =====================================================================
          1. HASIL POST-TEST TAHAP AKHIR HARI KE-7 (EPDS 10 PERTANYAAN + PEMAHAMAN 20 PERTANYAAN)
         ===================================================================== */}
      <section aria-labelledby="posttest-heading" className="space-y-3 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4
            id="posttest-heading"
            className="font-heading text-base font-bold text-[#2A2D22] flex items-center gap-2"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#F5F8EB] text-[#56632A] text-xs">
              1
            </span>
            <span>
              Hasil Tahap Akhir (Hari ke-7): Post-Test EPDS &amp; Quiz Pemahaman (1 Kali Pengerjaan)
            </span>
          </h4>
          {isPosttestComplete ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F8EB] border border-[#C5D49B] px-3 py-0.5 text-[11px] font-bold text-[#56632A]">
              <CheckCircle2 className="h-3.5 w-3.5" /> Selesai Dikerjakan (1x)
            </span>
          ) : dayInfo.unlocked.posttestAnxiety ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FCE8EE] px-3 py-0.5 text-[11px] font-bold text-[#C84B71]">
              Terbuka Hari ke-7
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-0.5 text-[11px] font-semibold text-gray-600">
              <Lock className="h-3 w-3" /> Terbuka pada Hari ke-7 (Saat ini Hari ke-{dayInfo.dayNumber})
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* A. Post-Test Skrining EPDS (10 Pertanyaan) */}
          <div className="rounded-[22px] border border-pink-100 bg-[#FFF7F9] p-4 sm:p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#C84B71]">
                  Post-Test EPDS (10 Pertanyaan)
                </span>
              </div>

              {posttestAnxiety ? (
                <div className="mt-2.5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-3xl font-bold text-[#2A2D22]">
                      {posttestAnxiety.totalScore}
                    </span>
                    <span className="text-sm text-[#767A6E]">
                      / {posttestAnxiety.maxScore} Poin EPDS
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#5F5B5D]">
                    Selesai pada:{' '}
                    {new Date(posttestAnxiety.completedAt).toLocaleDateString(
                      'id-ID',
                      {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      }
                    )}
                  </p>
                </div>
              ) : (
                <p className="mt-2 text-xs text-[#767A6E] leading-relaxed">
                  Terbuka di Hari ke-7 (10 pertanyaan EPDS, hanya 1x pengerjaan).
                </p>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-pink-100">
              {posttestAnxiety ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#56632A]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Sudah Dikerjakan (1x Pengerjaan)</span>
                </span>
              ) : dayInfo.unlocked.posttestAnxiety ? (
                <button
                  type="button"
                  onClick={() => openAnxietyDialog('posttest')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C84B71] hover:underline cursor-pointer"
                >
                  <span>Kerjakan Post-Test Hari ke-7</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500">
                  <Lock className="h-3.5 w-3.5" />
                  <span>Terbuka pada Hari ke-7</span>
                </span>
              )}
            </div>
          </div>

          {/* B. Post-Test Quiz Pemahaman Materi (20 Pertanyaan) */}
          <div className="rounded-[22px] border border-[#E8ECE0] bg-[#F7F9F2] p-4 sm:p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#56632A]">
                  Post-Test Quiz Pemahaman (20 Pertanyaan)
                </span>
                {posttestQuiz && (
                  <span className="rounded-full bg-white border border-[#D5DFC4] px-2.5 py-0.5 text-[10px] font-bold text-[#56632A]">
                    {posttestQuiz.percentage}%
                  </span>
                )}
              </div>

              {posttestQuiz ? (
                <div className="mt-2.5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-3xl font-bold text-[#2A2D22]">
                      {posttestQuiz.score}
                    </span>
                    <span className="text-sm text-[#767A6E]">
                      / {posttestQuiz.maxScore} Soal Benar
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#5F5B5D]">
                    Selesai pada:{' '}
                    {new Date(posttestQuiz.completedAt).toLocaleDateString(
                      'id-ID',
                      {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      }
                    )}
                  </p>
                </div>
              ) : (
                <p className="mt-2 text-xs text-[#767A6E] leading-relaxed">
                  Terbuka di Hari ke-7 bersamaan dengan Post-Test Skrining EPDS (20 soal pemahaman, hanya 1x pengerjaan).
                </p>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-[#E8ECE0]">
              {posttestQuiz ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#56632A]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Sudah Dikerjakan (1x Pengerjaan)</span>
                </span>
              ) : dayInfo.unlocked.posttestAnxiety ? (
                <button
                  type="button"
                  onClick={() => openAnxietyDialog('posttest')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#56632A] hover:underline cursor-pointer"
                >
                  <span>Kerjakan Quiz Post-Test Hari ke-7</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500">
                  <Lock className="h-3.5 w-3.5" />
                  <span>Terbuka pada Hari ke-7</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. RIWAYAT PENGERJAAN TEST (POST-TEST SAJA, TANPA KOLOM KRITERIA)
         ===================================================================== */}
      {visibleHistory.length > 0 && (
        <section aria-labelledby="history-heading" className="space-y-3 pt-2">
          <div className="flex items-center justify-between gap-2">
            <h4
              id="history-heading"
              className="font-heading text-base font-bold text-[#2A2D22] flex items-center gap-2"
            >
              <History className="h-4 w-4 text-[#C84B71]" />
              <span>Catatan Waktu Pengerjaan Evaluasi</span>
            </h4>
            <span className="text-xs text-[#767A6E]">
              {visibleHistory.length} evaluasi tercatat
            </span>
          </div>

          <div className="overflow-hidden rounded-[22px] border border-pink-100 bg-white shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF8FC] border-b border-[#ECE7F2] text-[#4A4D40] font-bold">
                  <tr>
                    <th className="py-3 px-4">Waktu Pengerjaan</th>
                    <th className="py-3 px-4">Jenis Evaluasi</th>
                    <th className="py-3 px-4 text-right">Skor / Nilai</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F4EBF0]">
                  {visibleHistory.map((item) => {
                    const dateFormatted = new Date(
                      item.completedAt
                    ).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    });

                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-[#FFF9FB] transition-colors"
                      >
                        <td className="py-3 px-4 text-[#6E6A6C] whitespace-nowrap">
                          {dateFormatted}
                        </td>
                        <td className="py-3 px-4 font-semibold text-[#2A2D22]">
                          {item.title}
                        </td>
                        <td className="py-3 px-4 text-right font-bold text-[#2A2D22]">
                          {item.score} / {item.maxScore}{' '}
                          <span className="text-[10px] font-normal text-[#767A6E]">
                            ({item.percentage}%)
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Ringkasan Refleksi & Langkah Pilihan Ibu (Level 2) */}
      {progress?.reflectionSelectedItems?.length ||
      progress?.reflectionNote ||
      progress?.evaluationCheckedItems?.length ? (
        <div className="rounded-[24px] border border-pink-100 bg-green-50/60 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-heading text-lg font-bold text-ink">
              Catatan Refleksi Diri &amp; Rencana Langkah Bunda (Level 2)
            </h4>
            <button
              type="button"
              onClick={() => enterWebApp('tips')}
              className="text-xs font-bold text-[#56632A] hover:underline cursor-pointer inline-flex items-center gap-1"
            >
              <span>Kunjungi Kebun Bunga Delima (Level 3)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          {progress.reflectionNote && (
            <p className="mt-2 rounded-[20px] border border-pink-100 bg-surface p-4 text-base italic text-ink">
              &ldquo;{progress.reflectionNote}&rdquo;
            </p>
          )}
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {[
              ...(progress.reflectionSelectedItems ?? []),
              ...(progress.evaluationCheckedItems ?? []),
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 rounded-[20px] border border-pink-100 bg-surface p-3.5 text-sm text-ink"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-green-700"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
