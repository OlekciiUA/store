import { Fragment } from "react";
import ContentLoader from "react-content-loader";

export const CarouselSkeletonWithCards = ({ items = 4, ...props }) => {
  const cardWidth = 192;
  const cardHeight = 200;
  const gap = 20;

  const totalWidth = 40 + items * (cardWidth + gap) + 40;
  const totalHeight = cardHeight;

  return (
    <ContentLoader
      speed={2}
      width={totalWidth}
      height={totalHeight}
      viewBox={`0 0 ${totalWidth} ${totalHeight}`}
      backgroundColor="#e0e0e0"
      foregroundColor="#f5f5f5"
      {...props}
    >
      <rect x="0" y={totalHeight / 2 - 20} rx="6" ry="6" width="30" height="40" />

      {Array.from({ length: items }).flatMap((_, i) => {
        const x = 40 + i * (cardWidth + gap);
        return [
          <rect key={`img-${i}`} x={x} y="0" rx="12" ry="12" width={cardWidth} height="120" />,
          <rect key={`line1-${i}`} x={x} y="130" rx="4" ry="4" width="180" height="14" />,
          <rect key={`line2-${i}`} x={x} y="150" rx="4" ry="4" width="140" height="14" />,
          <rect key={`line3-${i}`} x={x} y="170" rx="4" ry="4" width="100" height="14" />
        ];
      })}

      <rect
        x={totalWidth - 35}
        y={totalHeight / 2 - 20}
        rx="6"
        ry="6"
        width="30"
        height="40"
      />
    </ContentLoader>
  );
};


export const ProductCardSkeletonImage = (props) => (
  <ContentLoader
    speed={2}
    width='100%'
    height='100%'
    viewBox="0 0 192 130"
    backgroundColor="#e0e0e0"
    foregroundColor="#f5f5f5"
    {...props}
  >
    <rect x="0" y="0" rx="12" ry="12" width='100%' height="100%" />
  </ContentLoader>
);

export const NavigationSkeleton = (props) => (
  <ContentLoader
    speed={2}
    width={200}
    height={180}
    viewBox="0 0 200 180"
    backgroundColor="#e0e0e0"
    foregroundColor="#f5f5f5"
    {...props}
  >
    <rect x="0" y="0" rx="6" ry="6" width="180" height="20" />
    <rect x="0" y="30" rx="6" ry="6" width="150" height="20" />
    <rect x="0" y="60" rx="6" ry="6" width="170" height="20" />
    <rect x="0" y="90" rx="6" ry="6" width="140" height="20" />
    <rect x="0" y="120" rx="6" ry="6" width="160" height="20" />
    <rect x="0" y="150" rx="6" ry="6" width="130" height="20" />
  </ContentLoader>
);


export const ProductCardSkeleton1Line = (props) => (
  <ContentLoader
    speed={2}
    width={192}
    height={160}
    viewBox="0 0 192 160"
    backgroundColor="#e0e0e0"
    foregroundColor="#f5f5f5"
    {...props}
  >
    <rect x="0" y="0" rx="12" ry="12" width="192" height="120" />
    <rect x="0" y="130" rx="4" ry="4" width="150" height="14" />
  </ContentLoader>
);

export const SkeletonProduct = ({ width = "100%", padding = 16 }) => {
  const imgWidthPercent = 50;
  const textWidthPercent = 50;
  const fullWidth = 100;
  const rowHeight = 6;
  const rowGap = 3;

  const section1Height = 48;
  const sectionGap = 12;
  const tableY = section1Height + sectionGap;
  const buttonY = tableY + 10;
  const doubleButtonY = buttonY + sectionGap;
  const finalTableY = doubleButtonY + 10;

  return (
    <div style={{ width, padding: `${padding}px` }}>
      <ContentLoader
        speed={2}
        width="100%"
        height="100%"
        viewBox={`0 0 ${fullWidth} 110`}
        preserveAspectRatio="none"
        backgroundColor="#f3f3f3"
        foregroundColor="#ecebeb"
      >
        <rect x={0} y={0} width={imgWidthPercent - 2} height={section1Height} />

        <rect x={imgWidthPercent + 2} y={0} width={textWidthPercent - 4} height={4} />

        {[...Array(3)].map((_, i) => (
          <rect
            key={`mini-${i}`}
            x={imgWidthPercent + 2}
            y={5 + i * (rowHeight + 1.5)}
            width={textWidthPercent - 4}
            height={rowHeight}
          />
        ))}

        <rect
          x={imgWidthPercent + 2}
          y={5 + 3 * (rowHeight + 1.5) + 5}
          width={textWidthPercent - 4}
          height={10}
        />

        <rect
          x={imgWidthPercent + 5}
          y={5 + 3 * (rowHeight + 1.5) + 20}
          width={8}
          height={3}
        />

        <rect
          x={imgWidthPercent + 20}
          y={5 + 3 * (rowHeight + 1.5) + 20}
          width={10}
          height={3}
        />
        <rect
          x={imgWidthPercent + 35}
          y={5 + 3 * (rowHeight + 1.5) + 20}
          width={8}
          height={3}
        />

        <rect
          x={imgWidthPercent + 2}
          y={5 + 3 * (rowHeight + 1.5) + 26}
          width={textWidthPercent - 4}
          height={3}
        />

        <rect x={0} y={tableY} width={fullWidth} height={6} />

        <rect x={45} y={buttonY} width='10%' height={6} />

        <rect x={5} y={doubleButtonY} width={40} height={6} />
        <rect x={55} y={doubleButtonY} width={40} height={6} />

        <rect x={5} y={finalTableY} width={20} height={24} />
        {Array.from({ length: 4 }).map((_, rowIndex) => {
          const y = finalTableY + rowIndex * (rowHeight + rowGap);
          return (
            <Fragment key={`row-${rowIndex}`}>
              <rect key={`col1-${rowIndex}`} x={27} y={y} width={15} height={rowHeight} />
              <rect key={`col2-${rowIndex}`} x={44} y={y} width={55} height={rowHeight} />
            </Fragment>
          );
        })}
      </ContentLoader>
    </div >
  );
};

export const SkeletonBasket = ({ width = "100%", height = "100%", padding = 16 }) => {
  const fullWidth = 100;
  const sectionGap = 3;
  const rowHeight = 3;
  const imgWidth = 20;
  const imgHeight = rowHeight * 3;
  const textYShift = 1.5;

  // Координаты секций
  const firstRowY = 0;
  const secondRowY = firstRowY + 12 + sectionGap;
  const thirdRowY = secondRowY + imgHeight + sectionGap;
  const fourthRowY = thirdRowY + imgHeight + sectionGap;
  const buttonsRowY = fourthRowY + imgHeight + sectionGap;
  const finalBlockY = buttonsRowY + 12 + sectionGap;

  return (
    <div style={{ width, height, padding: `${padding}px` }}>
      <ContentLoader
        speed={2}
        width="100%"
        height="100%"
        viewBox={`0 0 ${fullWidth} 250`}
        preserveAspectRatio="none"
        backgroundColor="#f3f3f3"
        foregroundColor="#ecebeb"
      >
        {/* 1) Первая строка — 4 элемента */}
        {[...Array(4)].map((_, i) => (
          <rect key={`row1-${i}`} x={i * 24 + 1} y={firstRowY} width={22} height={rowHeight} />
        ))}

        {/* 2) Вторая строка — изображение + 3 элемента по центру */}
        <rect x={0} y={secondRowY} width={imgWidth} height={imgHeight} />
        {[...Array(3)].map((_, i) => (
          <rect
            key={`row2-${i}`}
            x={imgWidth + 4 + i * 25}
            y={secondRowY + imgHeight / 2 - rowHeight / 2 - textYShift}
            width={23}
            height={rowHeight}
          />
        ))}

        {/* 3) Третья строка */}
        <rect x={0} y={thirdRowY} width={imgWidth} height={imgHeight} />
        {[...Array(3)].map((_, i) => (
          <rect
            key={`row3-${i}`}
            x={imgWidth + 4 + i * 25}
            y={thirdRowY + imgHeight / 2 - rowHeight / 2 - textYShift}
            width={23}
            height={rowHeight}
          />
        ))}

        {/* 4) Четвёртая строка */}
        <rect x={0} y={fourthRowY} width={imgWidth} height={imgHeight} />
        {[...Array(3)].map((_, i) => (
          <rect
            key={`row4-${i}`}
            x={imgWidth + 4 + i * 25}
            y={fourthRowY + imgHeight / 2 - rowHeight / 2 - textYShift}
            width={23}
            height={rowHeight}
          />
        ))}

        {/* 5) Две кнопки по краям */}
        <rect x={0} y={buttonsRowY} width={15} height={rowHeight} />
        <rect x={80} y={buttonsRowY} width={15} height={rowHeight} />

        {/* 6) Финальный блок */}
        {/* а) Первый элемент — слева, второй — справа */}
        <rect x={0} y={finalBlockY - 8} width={20} height={rowHeight} />
        <rect x={22} y={finalBlockY - 8} width={20} height={rowHeight} />

        {/* б) Второй элемент — 4 строки + кнопка */}
        {[...Array(4)].map((_, i) => (
          <rect
            key={`final-text-${i}`}
            x={50}
            y={finalBlockY - 8 + i * (rowHeight + 4)}
            width={fullWidth}
            height={rowHeight}
          />
        ))}
        <rect
          x={65}
          y={finalBlockY - 8 + 3 * (rowHeight + 4)}
          width={20}
          height={rowHeight}
        />
      </ContentLoader>
    </div>
  );
};




















































// export const SkeletonCharacteristics = ({ height = 240, padding = 16 }) => {
//   const rows = 4;
//   const cellGap = 12;
//   const colWidths = ['20%', '78%'];
//   const cellHeight = (height - padding * 2 - (rows - 1) * cellGap) / rows;


//   return (
//     <div style={{ width: '90%', height: `${height}px`, padding: `${padding}px` }}>
//       <ContentLoader
//         speed={2}
//         width="100%"
//         height={height}
//         viewBox={`0 0 100 ${height}`}
//         preserveAspectRatio="none"
//         backgroundColor="#f3f3f3"
//         foregroundColor="#ecebeb"
//       >
//         {Array.from({ length: rows }).map((_, rowIndex) => {
//           let x = 0;
//           const y = padding + rowIndex * (cellHeight + cellGap);
//           return colWidths.map((w, colIndex) => {
//             const widthPercent = parseFloat(w);
//             const rect = (
//               <rect
//                 key={`noimg-${rowIndex}-${colIndex}`}
//                 x={`${x}`}
//                 y={y}
//                 width={`${widthPercent}`}
//                 height={cellHeight}
//               />
//             );
//             x += widthPercent + 2;
//             return rect;
//           });
//         })}
//       </ContentLoader>
//     </div>
//   );
// };


// export const SkeletonReview = ({ height = 240, padding = 16 }) => {
//   const rows = 4;
//   const cellGap = 12;
//   const imageWidthPercent = 35;
//   const tableWidthPercent = 55;
//   const colWidths = [20, 80];
//   const cellHeight = (height - padding * 2 - (rows - 1) * cellGap) / rows;


//   return (
//     <div style={{ width: '90%', height: `${height}px`, padding: `${padding}px` }}>
//       <ContentLoader
//         speed={2}
//         width="100%"
//         height={height}
//         viewBox={`0 0 100 ${height}`}
//         preserveAspectRatio="none"
//         backgroundColor="#f3f3f3"
//         foregroundColor="#ecebeb"
//       >
//         <rect
//           x="0"
//           y={padding}
//           width={`${imageWidthPercent}`}
//           height={height - padding * 2}
//         />

//         {Array.from({ length: rows }).map((_, rowIndex) => {
//           let x = imageWidthPercent + 5;
//           const y = padding + rowIndex * (cellHeight + cellGap);
//           return colWidths.map((w, colIndex) => {
//             const rect = (
//               <rect
//                 key={`withimg-${rowIndex}-${colIndex}`}
//                 x={`${x}`}
//                 y={y}
//                 width={`${(tableWidthPercent * w) / 100}`}
//                 height={cellHeight}
//               />
//             );
//             x += (tableWidthPercent * w) / 100 + 2;
//             return rect;
//           });
//         })}
//       </ContentLoader>
//     </div>
//   );
// };