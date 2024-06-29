/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { memo } from "react";
import { Data } from "../../interfaces";

interface SummaryData {
  all: number;
  online: number;
  offline: number;
  accepted: number;
  declined: number;
  pending: number;
  canceled: number;
  completed: number;
  confirmed: number;
}

interface SummaryCardsProps {
  data: Data;
  summaryData: { [key: string]: SummaryData };
  activeButton: string;
}

const SummaryCards: React.FC<SummaryCardsProps> = memo(
  ({ data, summaryData, activeButton }) => {
    const currentSummaryData: SummaryData = summaryData[activeButton] || {
      all: summaryData.all,
      online: summaryData.online,
      offline: summaryData.offline,
      accepted: summaryData.accepted,
      declined: summaryData.declined,
      pending: summaryData.pending,
      canceled: summaryData.canceled,
      completed: summaryData.completed,
      confirmed: summaryData.confirmed,
    };

    return (
      <div className="w-full md:w-1/2 lg:w-1/4 p-3 mt=[80px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-[80px]">
          <div className="summary-item mb-4 flex flex-col items-start">
            <div className="flex items-center">
              <span className="w-3 h-3 bg-orange-500 rounded-full mr-2"></span>
              <h5 className="summary-title font-semibold whitespace-nowrap">
                All Bookings
              </h5>
            </div>
            <p className="summary-value font-bold text-center">
              {currentSummaryData.all}k
            </p>
          </div>

          <div className="summary-item mb-4 flex flex-col items-start">
            <div className="flex items-center">
              <span className="w-3 h-3 bg-teal-500 rounded-full mr-2"></span>
              <h5 className="summary-title font-semibold whitespace-nowrap">
                Online
              </h5>
            </div>
            <p className="summary-value font-bold text-center">
              {currentSummaryData.online}k
            </p>
          </div>

          <div className="summary-item mb-4 flex flex-col items-start">
            <div className="flex items-center">
              <span className="w-3 h-3 bg-purple-500 rounded-full mr-2"></span>
              <h5 className="summary-title font-semibold whitespace-nowrap">
                Offline
              </h5>
            </div>
            <p className="summary-value font-bold text-center">
              {currentSummaryData.offline}k
            </p>
          </div>

          <div className="summary-item mb-4 flex flex-col items-start">
            <div className="flex items-center">
              <span className="w-3 h-3 bg-orange-500 rounded-full mr-2"></span>
              <h5 className="summary-title font-semibold whitespace-nowrap">
                Accepted
              </h5>
            </div>
            <p className="summary-value font-bold text-center">
              {currentSummaryData.accepted}k
            </p>
          </div>

          <div className="summary-item mb-4 flex flex-col items-start">
            <div className="flex items-center">
              <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
              <h5 className="summary-title font-semibold whitespace-nowrap">
                Declined
              </h5>
            </div>
            <p className="summary-value font-bold text-center">
              {currentSummaryData.declined}k
            </p>
          </div>

          <div className="summary-item mb-4 flex flex-col items-start">
            <div className="flex items-center">
              <span className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>
              <h5 className="summary-title font-semibold whitespace-nowrap">
                Pending
              </h5>
            </div>
            <p className="summary-value font-bold text-center">
              {currentSummaryData.pending}k
            </p>
          </div>

          <div className="summary-item mb-4 flex flex-col items-start">
            <div className="flex items-center">
              <span className="w-3 h-3 bg-gray-500 rounded-full mr-2"></span>
              <h5 className="summary-title font-semibold whitespace-nowrap">
                Canceled
              </h5>
            </div>
            <p className="summary-value font-bold text-center">
              {currentSummaryData.canceled}k
            </p>
          </div>

          <div className="summary-item mb-4 flex flex-col items-start">
            <div className="flex items-center">
              <span className="w-3 h-3 bg-teal-500 rounded-full mr-2"></span>
              <h5 className="summary-title font-semibold whitespace-nowrap">
                Completed
              </h5>
            </div>
            <p className="summary-value font-bold text-center">
              {currentSummaryData.completed}k
            </p>
          </div>

          <div className="summary-item mb-4 flex flex-col items-start">
            <div className="flex items-center">
              <span className="w-3 h-3 bg-pink-500 rounded-full mr-2"></span>
              <h5 className="summary-title font-semibold whitespace-nowrap">
                Confirmed
              </h5>
            </div>
            <p className="summary-value font-bold text-center">
              {currentSummaryData.confirmed}k
            </p>
          </div>
        </div>
      </div>
    );
  }
);

export default SummaryCards;
