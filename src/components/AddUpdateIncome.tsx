import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { v4 as uuidv4 } from "uuid";
import type { IAddUpdateIncomeProps, IIncomeRecord, ITransactionRecord } from "./Interfaces";

const AddUpdateIncome = ({
  isOverlayOpen,
  setIsOverlayOpen,
  isAddClicked,
  allRecords,
  setAllRecords,
  setAllUserIncomeRecords,
  allUserIncomeRecords,
  selectedIncomeRecord,
}: IAddUpdateIncomeProps) => {

  // const [allRecords, setAllRecords] = useState<ITransactionRecord[]>(JSON.parse(localStorage.getItem("allRecords") || "[]"));

  //for add section
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [amount, setAmount] = useState<number | "">("");
  const [date, setDate] = useState<string>(new Date().toLocaleDateString("en-CA"));

  //for edit section
  const [editTitle, setEditTitle] = useState<string>(
    selectedIncomeRecord?.title ?? "",
  );
  const [editDescription, setEditDescription] = useState<string>(
    selectedIncomeRecord?.description ?? "",
  );
  const [editAmount, setEditAmount] = useState<number | "">(
    selectedIncomeRecord?.amount ?? "",
  );
  const [editDate, setEditDate] = useState<string>(
    selectedIncomeRecord?.date ?? new Date().toLocaleDateString("en-CA"),
  );

  const handleTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
  };
  const handleDescriptionChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDescription(event.target.value);
  };
  const handleAmountChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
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
    const value = event.target.value
    setEditAmount(value === "" ? "" : Number(value));
  };

  const handleEditDateChange = (event: ChangeEvent<HTMLInputElement>) => {
    setEditDate(event.target.value);
  };

  function saveRecords(incomes: IIncomeRecord[], records: ITransactionRecord[]){
    setAllUserIncomeRecords(incomes);
    setAllRecords(records);

    localStorage.setItem("allUserIncomeRecords",JSON.stringify(incomes));
    localStorage.setItem("allRecords",JSON.stringify(records));
  }
  
  function handleAddSubmitButton() {
    const newIncomeRecord: IIncomeRecord = {
      id: uuidv4(),
      category: "Income",
      title: title,
      description: description || "-",
      amount: Number(amount),
      date: date,
    }

    saveRecords([...allUserIncomeRecords, newIncomeRecord], [...allRecords, newIncomeRecord]);

    setIsOverlayOpen(!isOverlayOpen);
  }

  // function handleAddSubmitButton() {
    
  //       //New User Income Record : new income record data entered by user
  //       const newIncomeRecord = {
  //         id: uuidv4(),
  //         category: "Income",
  //         title: title,
  //         description: description || "-",
  //         amount: amount,
  //         date: date,
  //       };

  //       //copies existing income records from allUserIncomeRecords and stores it in updatedIncomeRecords
  //       const updatedIncomeRecords = [...allUserIncomeRecords];

  //       //add new income record entered by user (newIncomeRecord) at end of updatedIncomeRecords
  //       updatedIncomeRecords.push(newIncomeRecord);

  //       //updates react state using setAllUserIncomeRecords so UI can re-render updated income record (updatedIncomeRecords)
  //       setAllUserIncomeRecords(updatedIncomeRecords);

  //       //stringifies and saves updated array (updatedIncomeRecords) permanently in browser's localStorage key named "allUserIncomeRecords" until removed
  //       localStorage.setItem(
  //         "allUserIncomeRecords",
  //         JSON.stringify(updatedIncomeRecords),
  //       );

  //       //makes changes in allRecords eventually
  //       const updatedRecords = [...allRecords, newIncomeRecord];

  //       setAllRecords(updatedRecords);

  //       localStorage.setItem("allRecords", JSON.stringify(updatedRecords));

  //       //setIsOverlayOpen is false to close AddUpdateIncome component
  //       setIsOverlayOpen(!isOverlayOpen);
  //     }

  function handleEditSubmitButton(){
    if (selectedIncomeRecord === null) {
      return
    }

    const editedIncomeRecord : IIncomeRecord = {
      id: selectedIncomeRecord?.id,
      category: "Income",
      title: editTitle,
      description: editDescription || "-",
      amount: Number(editAmount),
      date: editDate,
    }

    const updatedIncomeRecord = allUserIncomeRecords.map((incomeRecord) => {
      return editedIncomeRecord.id === incomeRecord.id ? editedIncomeRecord : incomeRecord;
    })

    const updatedRecord = allRecords.map((record) => {
      return editedIncomeRecord.id === record.id ? editedIncomeRecord : record;
    })

    saveRecords(updatedIncomeRecord, updatedRecord);

    setIsOverlayOpen(!isOverlayOpen);
  }

      // function handleEditSubmitButton(){

      //   const newEditIncomeRecord = {
      //     id: selectedIncomeRecord?.id,
      //     category: "Income",
      //     title: editTitle,
      //     description: editDescription || "-",
      //     amount: editAmount,
      //     date: editDate,
      //   };

      //   const updatedIncomeRecords =  allUserIncomeRecords.map((incomeRecord)=>{
      //     if (incomeRecord.id ===  newEditIncomeRecord.id) {
      //       return newEditIncomeRecord;
      //     } 
      //       return incomeRecord;
      //   })

      //   //updates react state using setAllUserIncomeRecords so UI can re-render updated income record (updatedIncomeRecords)
      //   setAllUserIncomeRecords(updatedIncomeRecords);

      //   //stringifies and saves updated array (updatedIncomeRecords) permanently in browser's localStorage key named "allUserIncomeRecords" until removed
      //   localStorage.setItem(
      //     "allUserIncomeRecords",
      //     JSON.stringify(updatedIncomeRecords),
      //   );

      //   //updates the data in allRecords
      //   const updatedRecords = allRecords.map((record:any) => {
      //     if (newEditIncomeRecord.id === record.id) {
      //       return newEditIncomeRecord;
      //     }

      //     return record;
      //   });

      //   //updates react state using setAllUserExpenseRecords so UI can re-render updated expense record (updatedExpenseRecords)
      //   setAllRecords(updatedRecords);

      //   //stringifies and saves updated array (updatedExpenseRecords) permanently in browser's localStorage key named "allUserExpenseRecords" until removed
      //   localStorage.setItem(
      //     "allRecords",
      //     JSON.stringify(updatedRecords),
      //   );

      //   //setIsOverlayOpen is false to close AddUpdateIncome component
      //   setIsOverlayOpen(!isOverlayOpen);
      // }

      function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        isAddClicked ? handleAddSubmitButton() :      handleEditSubmitButton();
      }

  return (
    <div className=" w-screen h-screen flex flex-col justify-center items-center">
      {/* main div containing everything : inner divs */}

      <form onSubmit={handleSubmit} className="relative flex flex-col items-center text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl gap-2 md:gap-3  border-2 border-blue-900 rounded-2xl bg-blue-50 m-2 py-5">
        <h1 className="font-bold text-blue-950 text-xl md:text-3xl px-3">
          {" "}
          {isAddClicked ? "Add" : "Update"} income record
        </h1>

        <div className="px-3">
          {/* {anyEmptyInputFields && (
            <div className="w-full flex flex-col">
              <div className="text-center border-2 border-red-600 bg-red-50 text-red-600 px-2 py-1 mx-2 rounded-sm text-sm">
                {emptyInputFieldsMessage}
              </div>
            </div>
          )} */}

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
              {isAddClicked ? "Add" : "Update"} income record
            </button>
          ) : (
            <button
            type="submit"
              className="rounded-xl px-2 bg-blue-900 text-white text-base my-2 md:text-xl border-2 border-black"
            >
              {isAddClicked ? "Add" : "Update"} income record
            </button>
          )}

          <button
          type="button"
            onClick={() => setIsOverlayOpen(!isOverlayOpen)}
            className="w-fit rounded-xl px-2 bg-red-100 border-2 border-red-600 text-red-600 text-base my-2 md:text-xl"
          >
            Cancel
          </button>
        </div>

        <button
        type="button"
          onClick={() => {
            setIsOverlayOpen(!isOverlayOpen);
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
export default AddUpdateIncome;
