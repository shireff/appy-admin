// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { ChartData, ChartOptions } from "chart.js";
// import React, { memo, useRef, useEffect } from "react";
// import { Line } from "react-chartjs-2";

// interface DashboardLineChartProps {
//   lineData: ChartData<"line">;
//   lineOptions: ChartOptions<"line">;
// }
// const DashboardLineChart = memo(
//   ({ lineData, lineOptions }: DashboardLineChartProps) => {
//     const lineChartRef = useRef<any>(null);

//     useEffect(() => {
//       if (lineChartRef.current) {
//         lineChartRef.current.update();
//       }
//     }, [lineData, lineOptions]);
//     return (
//       <div className="chart-container">
//         <div className="w-full h-96 md:h-[550px]">
//           <Line ref={lineChartRef} data={lineData} options={lineOptions} />
//         </div>
//       </div>
//     );
//   }
// );

/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ChartData, ChartOptions } from "chart.js";
import React, { memo, useRef, useEffect } from "react";
import { Line } from "react-chartjs-2";

interface DashboardLineChartProps {
  lineData: ChartData<"line">;
  lineOptions: ChartOptions<"line">;
}

const DashboardLineChart: React.FC<DashboardLineChartProps> = memo(
  ({ lineData, lineOptions }) => {
    const lineChartRef = useRef<any>(null);

    useEffect(() => {
      if (lineChartRef.current) {
        lineChartRef.current.update();
      }
    }, [lineData, lineOptions]);

    return (
      <div className="chart-container">
        <div className="w-full h-96 md:h-[550px]">
          <Line ref={lineChartRef} data={lineData} options={lineOptions} />
        </div>
      </div>
    );
  }
);

export default DashboardLineChart;
