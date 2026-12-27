import { motion } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import {
  ARTWORK_PLATES,
  COMPARISON_ROWS,
  type ArtworkPlate,
} from '../data/historicalData';
import { ResilientImage } from './ResilientImage';
import { CurtainReveal, EPIC_EASE, MaskedHeadline } from './SlideMotion';
import { EpicMotionFilm } from './EpicMotionFilm';
import { ZoomCornerIcon, type SpotlightSession } from './SpotlightFocus';

interface ComparisonAndGalleryProps {
  onInspectArtwork: (plate: ArtworkPlate) => void;
  onOpenFilm?: (startSceneIdx: number) => void;
  onOpenSpotlight?: (session: SpotlightSession) => void;
}

const GALLERY_PLATES: ArtworkPlate[] = [
  ARTWORK_PLATES.hero,
  ARTWORK_PLATES.rachGam,
  ARTWORK_PLATES.ngocHoi,
  ARTWORK_PLATES.triumph,
];

export function ComparisonAndGallery({
  onInspectArtwork,
  onOpenFilm,
  onOpenSpotlight,
}: ComparisonAndGalleryProps) {
  return (
    <section
      id="doi-chieu"
      className="bg-[#F6F1E7] text-[#1C1714] border-b border-[#DED4C3] overflow-hidden"
    >
      <div className="max-w-[1480px] mx-auto px-5 md:px-10 py-14 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.6, ease: EPIC_EASE }}
        >
          <p className="text-lg md:text-xl font-bold tracking-wider text-[#9E2A1C] mb-1.5">
            Tổng hợp đối chiếu
          </p>
          <MaskedHeadline
            as="h2"
            className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-[#1C1714]"
          >
            Song Kiếm Trấn Quốc: 1785 &amp; 1789
          </MaskedHeadline>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: EPIC_EASE }}
          className="mt-8 overflow-x-auto border-2 border-[#CBBCA5] bg-[#EFE8DA]"
        >
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b-2 border-[#CBBCA5] bg-[#E6DDD0]">
                <th className="py-4 px-6 font-display text-2xl md:text-3xl font-bold text-[#1C1714] w-1/5">
                  Tiêu chí
                </th>
                <th className="py-4 px-6 font-display text-2xl md:text-3xl font-bold text-[#9E2A1C] w-2/5">
                  Chống quân Xiêm (1785)
                </th>
                <th className="py-4 px-6 font-display text-2xl md:text-3xl font-bold text-[#9E2A1C] w-2/5">
                  Chống quân Thanh (1789)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#CBBCA5] text-xl md:text-[1.4rem]">
              {COMPARISON_ROWS.map((row, idx) => (
                <motion.tr
                  key={row.criterion}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.08,
                    ease: EPIC_EASE,
                  }}
                  onClick={() =>
                    onOpenSpotlight?.({
                      theme: 'light',
                      index: idx,
                      items: COMPARISON_ROWS.map((r) => ({
                        id: `cmp-${r.criterion}`,
                        eyebrow: 'Đối chiếu lịch sử · 1785 & 1789',
                        title: r.criterion,
                        compareLeft: {
                          label: 'Chống quân Xiêm (1785)',
                          value: r.xiem,
                        },
                        compareRight: {
                          label: 'Chống quân Thanh (1789)',
                          value: r.thanh,
                        },
                      })),
                    })
                  }
                  className="group hover:bg-[#E7DEC9] transition-colors duration-150 cursor-zoom-in"
                >
                  <td className="py-5 px-6 font-bold text-[#1C1714] align-top">
                    <div className="flex items-center justify-between gap-2">
                      <span>{row.criterion}</span>
                      <ZoomCornerIcon />
                    </div>
                  </td>
                  <td className="py-5 px-6 text-[#1C1714] align-top tabular-nums leading-snug font-medium">
                    {row.xiem}
                  </td>
                  <td className="py-5 px-6 text-[#1C1714] align-top tabular-nums leading-snug font-medium">
                    {row.thanh}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Embedded Epic Motion Film Reel */}
        <div className="mt-14 pt-10 border-t border-[#D6CBB8]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-lg md:text-xl font-bold tracking-wider text-[#9E2A1C] mb-1">
                Thước phim lịch sử chuyển động
              </p>
              <MaskedHeadline
                as="h3"
                className="font-display text-4xl md:text-5xl font-bold text-[#1C1714]"
              >
                Phim Ngắn: Bản Hùng Ca Tây Sơn (1784 – 1789)
              </MaskedHeadline>
            </div>
          </div>
          <EpicMotionFilm
            autoPlay={false}
            onExpandModal={onOpenFilm ? () => onOpenFilm(0) : undefined}
          />
        </div>

        {/* Triumph Feature + Interactive Gallery */}
        <div className="mt-14 pt-12 border-t border-[#D6CBB8]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <CurtainReveal direction="left" duration={0.9}>
                <div className="relative border border-[#D6CBB8] bg-[#16120F] overflow-hidden group">
                  <ResilientImage
                    src={ARTWORK_PLATES.triumph.src}
                    alt={ARTWORK_PLATES.triumph.alt}
                    title={ARTWORK_PLATES.triumph.title}
                    className="w-full aspect-[4/3]"
                    imgClassName="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onInspectArtwork(ARTWORK_PLATES.triumph)}
                    className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2.5 text-base font-bold bg-[#120F0D]/85 hover:bg-[#9E2A1C] text-[#F6F1E7] border border-[#42362B] transition-colors duration-200"
                  >
                    <Maximize2 className="w-4 h-4" />
                    <span>Xem toàn cảnh</span>
                  </motion.button>
                </div>
              </CurtainReveal>
              <p className="mt-3 text-base md:text-lg italic text-[#5E5243]">
                {ARTWORK_PLATES.triumph.caption}
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, ease: EPIC_EASE }}
              className="lg:col-span-5"
            >
              <p className="text-lg font-bold tracking-wider text-[#9E2A1C] mb-1.5">
                Khúc khải hoàn mùa xuân Kỷ Dậu
              </p>
              <MaskedHeadline
                as="h3"
                className="font-display text-4xl md:text-[2.75rem] font-bold text-[#1C1714] leading-tight"
              >
                Bản Lĩnh Việt Nam Bất Diệt
              </MaskedHeadline>
              <p className="mt-4 text-2xl md:text-[1.55rem] text-[#1C1714] leading-snug font-medium">
                Chiến bào sạm khói thuốc súng tiến vào Thăng Long giữa sắc đào Mùng 5 Tết đã khắc sâu biểu tượng ý chí độc lập, tự cường ngàn đời.
              </p>

              <div className="mt-8 pt-5 border-t border-[#D6CBB8]">
                <p className="text-base font-bold text-[#786B59] mb-3.5">
                  Chạm để phóng to tranh chiến thắng
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {GALLERY_PLATES.map((plate, i) => (
                    <motion.button
                      key={plate.id}
                      type="button"
                      whileHover={{ y: -5, scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      initial={{ opacity: 0, y: 12, rotateX: 10 }}
                      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: i * 0.08, ease: EPIC_EASE }}
                      onClick={() => onInspectArtwork(plate)}
                      className="group relative aspect-[4/3] overflow-hidden border-2 border-[#CBBCA5] hover:border-[#9E2A1C] bg-[#16120F] focus-visible:outline-2 focus-visible:outline-[#9E2A1C]"
                      aria-label={`Xem ${plate.title}`}
                    >
                      <ResilientImage
                        src={plate.src}
                        alt={plate.alt}
                        title={plate.title}
                        className="w-full h-full"
                        imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <span className="absolute inset-x-0 bottom-0 py-1 px-2 bg-[#120F0D]/85 text-xs font-semibold text-[#F6F1E7] truncate text-left">
                        {plate.figLabel}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
