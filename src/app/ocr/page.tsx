"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";

type Step = "scanning" | "ocr" | "confirm" | "edit" | "submitting";
type Field = "name" | "idFront" | "idBack" | "issueDate";

const INITIAL_DATA = {
  name: "이땡땡",
  idFront: "901010",
  idBack: "1011000",
  issueDate: "2011.02.14",
};

const CARD_FIELDS: { key: Field; cardLabel: string; formLabel: string; delay: number }[] = [
  { key: "name",      cardLabel: "name",      formLabel: "이름",         delay: 0.3 },
  { key: "idFront",   cardLabel: "idFront",   formLabel: "주민번호 앞자리", delay: 0.5 },
  { key: "idBack",    cardLabel: "idBack",    formLabel: "뒷자리",        delay: 0.65 },
  { key: "issueDate", cardLabel: "issueDate", formLabel: "발급일자",      delay: 0.8 },
];

// ─── 스캔 프레임 코너 ───────────────────────────
function ScanCorner({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const styles: Record<string, React.CSSProperties> = {
    tl: { top: 0, left: 0, borderTopWidth: 3, borderLeftWidth: 3 },
    tr: { top: 0, right: 0, borderTopWidth: 3, borderRightWidth: 3 },
    bl: { bottom: 0, left: 0, borderBottomWidth: 3, borderLeftWidth: 3 },
    br: { bottom: 0, right: 0, borderBottomWidth: 3, borderRightWidth: 3 },
  };
  return (
    <div
      className="absolute w-6 h-6"
      style={{ ...styles[position], borderStyle: "solid", borderColor: "#4ade80" }}
    />
  );
}

// ─── 메인 페이지 ────────────────────────────────
export default function OCRPage() {
  const [step, setStep] = useState<Step>("scanning");
  const [data, setData] = useState(INITIAL_DATA);
  const [activeField, setActiveField] = useState<Field | null>(null);
  const [ocrVisible, setOcrVisible] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step === "scanning") {
      setOcrVisible(false);
      const t = setTimeout(() => setStep("ocr"), 2200);
      return () => clearTimeout(t);
    }
    if (step === "ocr") {
      const t1 = setTimeout(() => setOcrVisible(true), 200);
      const t2 = setTimeout(() => setStep("confirm"), 2000);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }
  }, [step]);

  useEffect(() => {
    if (activeField) inputRef.current?.focus();
  }, [activeField]);

  const handleDataChange = (field: Field, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: "#0d1117" }}>

      {/* 헤더 */}
      <div className="flex items-center justify-between px-5 pt-12 pb-4 shrink-0">
        <button className="text-gray-400">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {(step === "ocr" || step === "confirm" || step === "edit") && (
          <motion.button
            className="text-gray-300 text-sm font-medium"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            onClick={() => setStep("scanning")}
          >
            다시 찍기
          </motion.button>
        )}
      </div>

      {/* 타이틀 */}
      <div className="px-5 mb-6 shrink-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={step === "scanning" || step === "ocr" ? "scan" : step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {(step === "scanning" || step === "ocr") && <>
              <h1 className="text-white text-xl font-bold">신분증을 자동으로 촬영할게요.</h1>
              <p className="text-gray-400 text-sm mt-1">사각형에 맞게 신분증을 놓아주세요.</p>
            </>}
            {(step === "confirm" || step === "edit") && <>
              <h1 className="text-white text-xl font-bold">아래 정보가 맞나요?</h1>
              {step === "confirm" && <p className="text-gray-400 text-sm mt-1">틀린 부분을 눌러서 수정할 수 있어요</p>}
            </>}
            {step === "submitting" && (
              <h1 className="text-white text-xl font-bold leading-snug">정보가 맞는지<br />확인해볼게요</h1>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 콘텐츠 */}
      <div className="flex-1 px-5 flex flex-col items-center justify-center">
        <LayoutGroup>

          {/* ── 스캔 단계 ── */}
          <AnimatePresence>
            {step === "scanning" && (
              <motion.div
                className="relative"
                style={{ width: 320 }}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute -inset-4 pointer-events-none">
                  <ScanCorner position="tl" /><ScanCorner position="tr" />
                  <ScanCorner position="bl" /><ScanCorner position="br" />
                </div>
                {/* 카드 껍데기 */}
                <div className="rounded-2xl overflow-hidden" style={{
                  width: 320, height: 202,
                  background: "linear-gradient(135deg, #1e293b, #0f172a)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                }}>
                  <div className="flex items-center gap-2 px-4 pt-4">
                    <div className="w-6 h-6 rounded-full bg-gray-600 opacity-60" />
                    <span className="text-gray-400 text-xs">주민등록증</span>
                  </div>
                  {/* 스캔 라인 */}
                  <motion.div
                    className="absolute left-0 right-0 h-0.5"
                    style={{ background: "linear-gradient(90deg, transparent, #4ade80, transparent)" }}
                    animate={{ top: ["10%", "90%", "10%"] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
                <p className="text-gray-400 text-xs text-center mt-4">인쇄물이 아닌 실제 신분증을 촬영해주세요.</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── OCR / Confirm / Edit / Submitting — 공유 컨테이너 ── */}
          {(step === "ocr" || step === "confirm" || step === "edit" || step === "submitting") && (
            <div style={{ perspective: "600px", width: step === "edit" ? "100%" : 320 }}>
            <motion.div
              layoutId="card-container"
              layout
              className="rounded-2xl overflow-hidden w-full"
              style={{
                background: "linear-gradient(135deg, #1e293b, #0f172a)",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                transformOrigin: "50% 100%",
              }}
              initial={step === "ocr" ? { opacity: 0, scale: 0.08, rotateX: 35 } : false}
              animate={step === "submitting"
                ? { rotateX: 90, y: 180, opacity: 0 }
                : { opacity: 1, scale: 1, rotateX: 0, y: 0 }
              }
              transition={step === "submitting"
                ? { duration: 0.65, ease: [0.4, 0, 0.8, 1] }
                : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
              }
            >
              {/* 카드 헤더 (항상 표시) */}
              <div className="flex items-center gap-2 px-4 pt-4 pb-1">
                <div className="w-6 h-6 rounded-full bg-gray-600 opacity-60" />
                <span className="text-gray-400 text-xs">주민등록증</span>
              </div>

              {/* ── 카드 뷰 (ocr / confirm / submitting) ── */}
              <AnimatePresence mode="wait">
                {(step === "ocr" || step === "confirm" || step === "submitting") && (
                  <motion.div
                    key="card-fields"
                    className="relative px-4 pb-4"
                    style={{ minHeight: 140 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* OCR 텍스트 필드 */}
                    <div className="flex flex-col gap-2 mt-2">
                      {CARD_FIELDS.map(({ key, delay }) => (
                        <motion.div
                          key={key}
                          layoutId={`field-${key}`}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.35, delay }}
                        >
                          <motion.button
                            className="px-2 py-1 rounded-lg text-base font-bold text-left"
                            style={{
                              backgroundColor: "rgba(59,130,246,0.3)",
                              color: "#93c5fd",
                            }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => {
                              if (step === "confirm") {
                                setStep("edit");
                                setActiveField(key);
                              }
                            }}
                          >
                            {key === "idFront"
                              ? data.idFront
                              : key === "idBack"
                              ? data.idBack
                              : key === "name"
                              ? data.name
                              : data.issueDate}
                          </motion.button>
                        </motion.div>
                      ))}
                    </div>

                    {/* 사진 자리 */}
                    <div
                      className="absolute right-4 top-2 w-16 h-20 rounded-lg"
                      style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                    />
                  </motion.div>
                )}

                {/* ── 폼 뷰 (edit) ── */}
                {step === "edit" && (
                  <motion.div
                    key="form-fields"
                    className="px-4 pb-5 flex flex-col gap-4 mt-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25, delay: 0.15 }}
                  >
                    {CARD_FIELDS.map(({ key, formLabel }) => {
                      const isActive = activeField === key;
                      return (
                        <motion.div key={key} layoutId={`field-${key}`} layout>
                          <p className="text-xs text-gray-400 mb-1">{formLabel}</p>
                          <motion.button
                            className="w-full px-3 py-2 rounded-xl text-base font-bold text-left flex justify-between items-center"
                            style={{
                              backgroundColor: isActive ? "rgba(96,165,250,0.25)" : "rgba(59,130,246,0.15)",
                              color: "#93c5fd",
                              border: isActive ? "1px solid #60a5fa" : "1px solid transparent",
                            }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setActiveField(isActive ? null : key)}
                          >
                            <span>{data[key]}</span>
                            {isActive && <span className="text-gray-400 text-sm">✕</span>}
                          </motion.button>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
            </div>
          )}

        </LayoutGroup>
      </div>

      {/* 숨겨진 input */}
      <input
        ref={inputRef}
        className="sr-only"
        value={activeField ? data[activeField] : ""}
        onChange={(e) => activeField && handleDataChange(activeField, e.target.value)}
      />

      {/* 하단 버튼 */}
      <div className="px-5 pb-10 pt-4 shrink-0">
        <AnimatePresence mode="wait">
          {(step === "ocr" || step === "confirm") && (
            <motion.div
              key="confirm-btns"
              className="flex gap-3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.35, delay: step === "confirm" ? 0 : 0.9 }}
            >
              <motion.button
                className="flex-1 h-14 rounded-2xl bg-white text-gray-900 font-semibold"
                whileTap={{ scale: 0.96 }}
                onClick={() => setStep("edit")}
              >수정하기</motion.button>
              <motion.button
                className="flex-1 h-14 rounded-2xl font-semibold text-white"
                style={{ backgroundColor: "#0064FF" }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setStep("submitting")}
              >네, 맞아요</motion.button>
            </motion.div>
          )}

          {step === "edit" && (
            <motion.button
              key="edit-btn"
              className="w-full h-14 rounded-2xl font-semibold text-white"
              style={{ backgroundColor: "#0064FF" }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => { setActiveField(null); setStep("confirm"); }}
            >확인</motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
