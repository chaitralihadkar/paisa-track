import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { v4 as uuidv4 } from "uuid";
import type { IAddUpdateExpenseProps, IExpenseRecord, ITransactionRecord } from "./Interfaces";

const AddUpdateExpense = ({
  isOverlayOpen,
  setIsOverlayOpen,
  isAddClicked,
  allUserExpenseRecords,
  setAllUserExpenseRecords,
  selectedExpenseRecord,
  allRecords,
  setAllRecords
}: IAddUpdateExpenseProps) => {

  // const [allRecords, setAllRecords] = useState<ITransactionRecord[]>(JSON.parse(localStorage.getItem("allRecords") || "[]"));

  //for add section
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [amount, setAmount] = useState<number | "">("");
  const [date, setDate] = useState<string>(new Date().toLocaleDateString("en-CA"));

  //for edit section
  const [editTitle, setEditTitle] = useState<string>(
    selectedExpenseRecord?.title ?? "",
  );
  const [editDescription, setEditDescription] = useState<string>(
    selectedExpenseRecord?.description ?? "",
  );
  const [editAmount, setEditAmount] = useState<number | "">(
    selectedExpenseRecord?.amount ?? "",
  );
  const [editDate, setEditDate] = useState<string>(
    selectedExpenseRecord?.date ?? new Date().toLocaleDateString("en-CA"),
  );

  const handleTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
  };
  const handleDescriptionChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDescription(event.target.value);
  };
  const handleAmountChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setAmount(value === "" ? "" : Number(value));
  }; 
  const handleDateChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDate(event.target.value);
  };

  const handleEditTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setEditTitle(event.target.value);
  };

  const handleEditDescriptionChange = (event: ChangeEvent<HTMLInputElement>) => {
    setEditDescription(event.target.value);
  };

  const handleEditAmountChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setEditAmount(value === "" ? "" : Number(value));
  };

  const handleEditDateChange = (event: ChangeEvent<HTMLInputElement>) => {
    setEditDate(event.target.value);
  };

  function saveRecords(expenses: IExpenseRecord[], records: ITransactionRecord[]){
    setAllUserExpenseRecords(expenses);
    setAllRecords(records);

    localStorage.setItem("allUserExpenseRecords",JSON.stringify(expenses));
    localStorage.setItem("allRecords",JSON.stringify(records));
  }

  function handleAddSubmitButton() {
    const newExpenseRecord : IExpenseRecord = {
      id: uuidv4(),
      category: "Expense",
      title: title,
      description: description || "-",
      amount: Number(amount),
      date: date,
    }

    saveRecords([...allUserExpenseRecords, newExpenseRecord],[...allRecords, newExpenseRecord]);

    setIsOverlayOpen(!isOverlayOpen);
  }

  // function handleAddSubmitButton() {
  //       //New User Expense Record : new expense record data entered by user
  //       const newExpenseRecord = {
  //         id: uuidv4(),
  //         category: "Expense",
  //         title: title,
  //         description: description || "-",
  //         amount: amount,
  //         date: date,
  //       };

  //       //copies existing expense records from allUserExpenseRecords and stores it in updatedExpenseRecords
  //       const updatedExpenseRecords = [...allUserExpenseRecords];

  //       //add new expense record entered by user (newExpenseRecord) at end of updatedExpenseRecords
  //       updatedExpenseRecords.push(newExpenseRecord);

  //       //updates react state using setAllUserExpenseRecords so UI can re-render updated expense record (updatedExpenseRecords)
  //       setAllUserExpenseRecords(updatedExpenseRecords);

  //       //stringifies and saves updated array (updatedExpenseRecords) permanently in browser's localStorage key named "allUserExpenseRecords" until removed
  //       localStorage.setItem(
  //         "allUserExpenseRecords",
  //         JSON.stringify(updatedExpenseRecords),
  //       );

  //       //makes changes in allRecords eventually
  //       const updatedRecords = [...allRecords, newExpenseRecord];

  //       setAllRecords(updatedRecords);

  //       localStorage.setItem("allRecords", JSON.stringify(updatedRecords));

  //       //setIsOverlayOpen is false to close AddUpdateIncome component
  //       setIsOverlayOpen(!isOverlayOpen);
  //   }

  function handleEditSubmitButton(){
    if (selectedExpenseRecord === null) {
      return;
    }

    const editedExpenseRecord : IExpenseRecord = {
      id: selectedExpenseRecord?.id,
      category: "Expense",
      title: editTitle,
      description: editDescription || "-",
      amount: Number(editAmount),
      date: editDate,
    }

    const updatedExpenseRecords = allUserExpenseRecords.map((expenseRecord) => {
      return editedExpenseRecord.id === expenseRecord.id ? editedExpenseRecord : expenseRecord;
    })

    const updatedRecords = allRecords.map((record) => {
      return editedExpenseRecord.id === record.id ? editedExpenseRecord : record;
    })

    saveRecords(updatedExpenseRecords,  updatedRecords);

    setIsOverlayOpen(!isOverlayOpen);
  }

  // function handleEditSubmitButton() {
  //       const editedExpenseRecord = {
  //         id: selectedExpenseRecord?.id,
  //         category: "Expense",
  //         title: editTitle,
  //         description: editDescription || "-",
  //         amount: editAmount,
  //         date: editDate,
  //       };

  //       const updatedExpenseRecords = allUserExpenseRecords.map((expenseRecord:IExpenseRecord) => {
  //         if (editedExpenseRecord.id == expenseRecord.id) {
  //           return editedExpenseRecord;
  //         }
  //         return expenseRecord;
  //       });

  //       //updates react state using setAllUserExpenseRecords so UI can re-render updated expense record (updatedExpenseRecords)
  //       setAllUserExpenseRecords(updatedExpenseRecords);

  //       //stringifies and saves updated array (updatedExpenseRecords) permanently in browser's localStorage key named "allUserExpenseRecords" until removed
  //       localStorage.setItem(
  //         "allUserExpenseRecords",
  //         JSON.stringify(updatedExpenseRecords),
  //       );

  //       //updates the data in allRecords
  //       const updatedRecords = allRecords.map((record:ITransactionRecord) => {
  //         if (editedExpenseRecord.id === record.id) {
  //           return editedExpenseRecord;
  //         }

  //         return record;
  //       });

  //       //updates react state using setAllUserExpenseRecords so UI can re-render updated expense record (updatedExpenseRecords)
  //       setAllRecords(updatedRecords);

  //       //stringifies and saves updated array (updatedExpenseRecords) permanently in browser's localStorage key named "allUserExpenseRecords" until removed
  //       localStorage.setItem(
  //         "allRecords",
  //         JSON.stringify(updatedRecords),
  //       );

  //       //setIsOverlayOpen is false to close AddUpdateIncome component
  //       setIsOverlayOpen(!isOverlayOpen);
  //     }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    isAddClicked ? handleAddSubmitButton() : handleEditSubmitButton();
  }

  return (
    <div className=" w-screen h-screen flex flex-col justify-center items-center">
      {/* main div containing everything : inner divs */}
      <form onSubmit={handleSubmit} className="relative flex flex-col items-center text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl gap-2 md:gap-3  border-2 border-blue-900 rounded-2xl bg-blue-50 m-2 py-5">
        <h1 className="font-bold text-blue-950 text-xl md:text-3xl px-3">
          {isAddClicked ? "Add" : "Update"} expense record
        </h1>

        <div className="px-3">

          <div className="flex items-center justify-between m-1">
            <label htmlFor="title" className="font-bold text-blue-950">
              Title:
            </label>
            <input
                type="text"
                name="title"
                id="title"
                placeholder="title"
                className="text-center border-2 bg-blue-50 rounded-sm md:text-xl"
                value={isAddClicked? (title) : (editTitle)}
                onChange={isAddClicked? (handleTitleChange) : (handleEditTitleChange)}
                required
              />
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 m-1.5">
            <label htmlFor="description" className="font-bold text-blue-950">
              Description:
            </label>
            <input
                type="text"
                name="description"
                id="description"
                placeholder="description (optional)"
                className="text-center border-2 bg-blue-50 rounded-sm md:text-xl"
                value={isAddClicked? (description) : (editDescription)}
                onChange={isAddClicked? (handleDescriptionChange) : (handleEditDescriptionChange)}
              />
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 m-1.5">
            <label htmlFor="amount" className="font-bold text-blue-950">
              Amount:
            </label>
            <input
                type="number"
                name="amount"
                id="amount"
                placeholder="amount"
                className="text-center border-2 bg-blue-50 rounded-sm md:text-xl"
                value={isAddClicked? (amount) : (editAmount)}
                onChange={isAddClicked? (handleAmountChange) : (handleEditAmountChange)}
                required
                min={1}
              />
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 m-1.5">
            <label htmlFor="date" className="font-bold text-blue-950">
              Date:
            </label>
            <input
                type="date"
                name="date"
                id="date"
                className="w-[216px] sm:w-[252.8px] md:w-[312px] border-2 bg-blue-50 rounded-sm md:text-xl"
                value={isAddClicked? (date) : (editDate)}
                onChange={isAddClicked? (handleDateChange) : (handleEditDateChange)}
                required
              />
          </div>
        </div>

        <div className="flex flex-col items-center font-bold text-blue-950">
          {isAddClicked ? (
            <button
              type="submit"
              className="rounded-xl px-2 bg-blue-900 text-white text-base my-2 md:text-xl border-2 border-black"
            >
              {isAddClicked ? "Add" : "Update"} expense record
            </button>
          ) : (
            <button
              type="submit"
              className="rounded-xl px-2 bg-blue-900 text-white text-base my-2 md:text-xl border-2 border-black"
            >
              {isAddClicked ? "Add" : "Update"} expense record
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setIsOverlayOpen(!isOverlayOpen);
            }}
            className="w-fit rounded-xl px-2 bg-red-100 border-2 border-red-600 text-red-600 text-base my-2 md:text-xl"
          >
            Cancel
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsOverlayOpen(!setIsOverlayOpen);
          }}
        >
          <img
            src="src/assets/close.png"
            alt="Add"
            className="absolute right-2 top-2 w-4 sm:w-5 md:w-6 lg:w-7 xl:w-8 2xl:w-9 rounded-full"
          />
        </button>
      </form>
    </div>
  );
};

export default AddUpdateExpense;