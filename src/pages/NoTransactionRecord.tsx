import { useState } from "react";
import AddUpdateTransaction from "../components/AddUpdateTransaction";
import type { INoTransactionRecord } from "../components/Interfaces";

const NoTransactionRecord = ({allRecords, setAllRecords, allUserIncomeRecords, setAllUserIncomeRecords, allUserExpenseRecords, setAllUserExpenseRecords}:INoTransactionRecord) => {

    const [isOverlayOpen, setIsOverlayOpen] = useState<boolean>(false);
    const [isAddClicked, setIsAddClicked] = useState<boolean>(false);

    const handleOverlay = () => {
      setIsOverlayOpen(true);
      setIsAddClicked(true);
    }

  return (
    <div className="flex flex-col h-screen px-2 py-2 md:px-4 md:py-4 xl:px-6 xl:py-6 2xl:px-8 2xl:py-8 items-center justify-center">
      <div className="relative flex flex-col items-center text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7">

          <h2 className="font-bold text-blue-950 text-sm sm:text-xl">No Transaction Records Yet</h2>
          <p>Add your first transaction record to see your summary here</p>

          <button onClick={handleOverlay} className="w-fit flex gap-1.5 px-3 py-1 border-3 border-blue-900 rounded-full bg-blue-50 font-bold text-blue-950">
            <img
              src="src/assets/plus.png"
              alt="Add"
              className="w-5 sm:w-6 md:w-7 lg:w-8 xl:w-9 2xl:w-10 rounded-full"
            />
            Add Transaction Record
          </button>

          {isOverlayOpen && (
            <div className="fixed bg-black/50 top-0 bottom-0 left-0 right-0">
              <AddUpdateTransaction isOverlayOpen={isOverlayOpen} setIsOverlayOpen={setIsOverlayOpen} isAddClicked={isAddClicked} setAllRecords={setAllRecords} allRecords={allRecords} selectedRecord={null} allUserIncomeRecords={allUserIncomeRecords} setAllUserIncomeRecords={setAllUserIncomeRecords} allUserExpenseRecords={allUserExpenseRecords} setAllUserExpenseRecords={setAllUserExpenseRecords}/>
            </div>
            
          )}
      </div>
     </div>
  );
};

export default NoTransactionRecord
