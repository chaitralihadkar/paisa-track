import { useState } from "react";
import AddUpdateExpense from "../components/AddUpdateExpense";
import type { INoExpenseRecord } from "../components/Interfaces";

const NoExpenseRecord = ({allUserExpenseRecords, setAllUserExpenseRecords, allRecords, setAllRecords} : INoExpenseRecord) => {

    const [isOverlayOpen, setIsOverlayOpen] = useState<boolean>(false);
    const [isAddClicked, setIsAddClicked] = useState<boolean>(false);

    // const [allUserExpenseRecords, setAllUserExpenseRecords] = useState<any[]>(JSON.parse(localStorage.getItem("allUserExpenseRecords")|| "[]"));

    const handleOverlay = () => {
      setIsOverlayOpen(true);
      setIsAddClicked(true);
    }

  return (
    <div className="flex flex-col h-screen px-2 py-2 md:px-4 md:py-4 xl:px-6 xl:py-6 2xl:px-8 2xl:py-8 items-center justify-center">
      <div className="relative flex flex-col items-center text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7">

          <h2 className="font-bold text-blue-950 text-sm sm:text-xl">No Expense Records Yet</h2>
          <p>Add your first expense record to see your summary here</p>

          <button onClick={handleOverlay} className="w-fit flex gap-1.5 px-3 py-1 border-3 border-blue-900 rounded-full bg-blue-50 font-bold text-blue-950">
            <img
              src="src/assets/plus.png"
              alt="Add"
              className="w-5 sm:w-6 md:w-7 lg:w-8 xl:w-9 2xl:w-10 rounded-full"
            />
            Add Expense Record
          </button>

          {isOverlayOpen && (
            <div className="fixed bg-black/50 top-0 bottom-0 left-0 right-0">
              <AddUpdateExpense isOverlayOpen={isOverlayOpen} setIsOverlayOpen={setIsOverlayOpen} isAddClicked={isAddClicked} setAllUserExpenseRecords={setAllUserExpenseRecords} allUserExpenseRecords={allUserExpenseRecords} selectedExpenseRecord={null}
              allRecords={allRecords}
              setAllRecords={setAllRecords}/>
            </div>
            
          )}
      </div>
     </div>
  );
};

export default NoExpenseRecord