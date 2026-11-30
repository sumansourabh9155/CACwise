/* eslint-disable @next/next/no-img-element */
const L = (n: string) => `/img/leak/${n}.svg`;

function Pic({ n, className, wrap }: { n: string; className: string; wrap?: string }) {
  return (
    <div className={className}>
      {wrap ? (
        <div className={`absolute ${wrap}`}>
          <img alt="" className="block size-full max-w-none" src={L(n)} />
        </div>
      ) : (
        <img alt="" className="absolute inset-0 block size-full max-w-none" src={L(n)} />
      )}
    </div>
  );
}

/** 01 — Meta can't see all your sales */
export function LeakOne() {
  return (
    <div className="relative flex items-center gap-[0.28px] overflow-clip pb-[11.8px] pl-[12.85px] pr-[81.5px] pt-[11.8px]">
      <Pic n="b551d" className="relative h-[67.265px] w-[7.822px] shrink-0" wrap="inset-[-1.35%_-11.62%]" />
      <Pic n="a78dd" className="relative h-[54.539px] w-[62.575px] shrink-0" wrap="inset-[-1.53%_-0.58%]" />
      <Pic n="2aa94" className="relative h-[32.724px] w-[34.64px] shrink-0" />
      <Pic n="78ffc" className="absolute inset-[35%_58.1%_35%_10.62%]" wrap="inset-[-3.26%_-0.31%_-3.25%_-0.31%]" />
      <Pic n="852b1" className="absolute inset-[28%_89.66%_28%_6.43%]" />
      <Pic n="56db2" className="absolute inset-[28%_73.18%_28%_24.58%]" wrap="inset-[-2.73%_-24.41%]" />
      <p className="absolute inset-[42%_44.83%_42.6%_45.95%] text-center text-[11.8px] font-bold text-white">Meta</p>
    </div>
  );
}

/** 02 — Your ads look the same */
export function LeakTwo() {
  return (
    <div className="relative flex flex-col gap-[8.71px] overflow-clip pb-[3.5px] pl-[12.7px] pr-[36.4px] pt-[19.2px]">
      <Pic n="2ebda" className="relative h-[38.346px] w-[150.909px] shrink-0" />
      <div className="relative flex flex-col items-center gap-[1.74px]">
        <Pic n="6a504" className="relative h-[6.973px] w-[150.909px] shrink-0" wrap="inset-[0_-0.6%_-13.04%_-0.6%]" />
        <p className="h-[12.46px] w-[133px] text-center text-[10.9px] font-bold text-ink">Meta treats these as 1 ad</p>
      </div>
      <Pic n="ae667" className="absolute inset-[28.76%_20.91%_55.9%_9.09%]" />
    </div>
  );
}

/** 03 — Budget is spread too thin */
export function LeakThree() {
  return (
    <div className="relative flex flex-col gap-[24.93px] overflow-clip pb-[0.2px] pl-[5.5px] pr-[9.1px] pt-[20.4px]">
      <div className="flex flex-col items-center gap-[8.73px]">
        <p className="h-[16.2px] w-[111px] text-center text-[10.9px] font-bold text-brand">Data needed to learn</p>
        <Pic n="63135" className="relative h-0 w-[185.455px] shrink-0" wrap="inset-[-0.91px_0]" />
      </div>
      <div className="flex w-[185.455px] items-start pl-[3.6px]">
        <Pic n="bf182" className="relative h-[20.4px] w-[174.546px] shrink-0" />
      </div>
      <p className="absolute inset-[105.97%_20.86%_-22.43%_18.14%] text-center text-[10px] text-subtle">
        11 ad sets, none get there
      </p>
    </div>
  );
}

/** 04 — The page loses the click */
export function LeakFour() {
  return (
    <div className="relative flex flex-col overflow-clip pb-[43.8px] pl-[21.8px] pr-[41.8px] pt-[5.1px]">
      <Pic n="3250b" className="relative h-[41.945px] w-[136.364px] shrink-0" wrap="inset-[-2.17%_-0.67%]" />
      <Pic n="48552" className="absolute inset-[8.44%_74.09%_88.18%_14.09%]" />
      <Pic n="74570" className="absolute inset-[29.26%_28.18%_66.23%_18.18%]" />
      <Pic n="a7fb9" className="absolute inset-[29.26%_64.55%_66.23%_18.18%]" />
      <p className="absolute inset-[37.7%_43.59%_54.87%_33.41%] text-center text-[10px] text-subtle">Loading…</p>
      <Pic n="a9833" className="absolute inset-[4.5%_6.36%_70.74%_73.64%]" />
      <p className="absolute inset-[11.82%_10%_78.9%_77.5%] text-center text-[12.7px] font-bold text-white">3s+</p>
    </div>
  );
}
