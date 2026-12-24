import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import type { INewRecord } from "./Interfaces";

const AddUpdateTransaction = ({
  isOverlayOpen,
  setIsOverlayOpen,
  isAddClicked,
  allRecords,
  setAllRecords,
  allUserIncomeRecords,
  setAllUserIncomeRecords,
  allUserExpenseRecords,
  setAllUserExpenseRecords,
  selectedRecord,
}) => {

  //for add section
  const [category, setCategory] = useState<"Income" | "Expense">("Income");
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [amount, setAmount] = useState<number>(0);
  const [date, setDate] = useState<string>(new Date().toLocaleDateString("en-CA"));

  //for edit section
  const [editCategory, setEditCategory] = useState<any>(
    isAddClicked ? null : selectedRecord.category,
  );

  const [editTitle, setEditTitle] = useState<any>(
    isAddClicked ? null : selectedRecord.title,
  );
  const [editDescription, setEditDescription] = useState<any>(
    isAddClicked ? null : selectedRecord.description,
  );
  const [editAmount, setEditAmount] = useState<any>(
    isAddClicked ? null : selectedRecord.amount,
  );
  const [editDate, setEditDate] = useState<any>(
    isAddClicked ? null : selectedRecord.date,
  );

  const handleCategoryChange = (event: any) => {
    setCategory(event.target.value);
  };

  const handleTitleChange = (event: any) => {
    setTitle(event.target.value);
  };

  const handleDescriptionChange = (event: any) => {
    setDescription(event.target.value);
  };

  const handleAmountChange = (event: any) => {
    setAmount(event.target.value);
  };

  const handleDateChange = (event: any) => {
    setDate(event.target.value);
  };

  const handleEditCategoryChange = (event: any) => {
    setEditCategory(event.target.value);
  };

  const handleEditTitleChange = (event: any) => {
    setEditTitle(event.target.value);
  };

  const handleEditDescriptionChange = (event: any) => {
    setEditDescription(event.target.value);
  };

  const handleEditAmountChange = (event: any) => {
    setEditAmount(event.target.value);
  };

  const handleEditDateChange = (event: any) => {
    setEditDate(event.target.value);
  };

  function handleAddSubmitButton() {
        //New Record : new record data entered by user
        const newRecord : INewRecord = {
          id: uuidv4(),
          category,
          title,
          description : description || "-",
          amount,
          date,
        };

        //copies existing income records from allRecords and stores it in updatedRecords add new record entered by user (newRecord) at end of updatedRecord
        const updatedRecord : INewRecord[] = [...allRecords, newRecord];

        //updates react state using setAllRecords so UI can re-render updated expense record (updatedRecord)
        setAllRecords(updatedRecord);

        // console.log(allRecords);

        //stringifies and saves updated array (updatedRecord) permanently in browser's localStorage key named "allRecords" until removed
        localStorage.setItem("allRecords", JSON.stringify(updatedRecord));

        //checks for category, if category is income, it updates allUserIncomeRecords else, it updates allUserExpenseRecords
        if (newRecord.category == "Income") {
          //copies existing income records from allUserIncomeRecords and stores it in updatedIncomeRecord, then add new record entered by user (newRecord) at end of updatedIncomeRecord
          const updatedIncomeRecord = [...allUserIncomeRecords, newRecord];

          //updates react state using setAllUserIncomeRecords so UI can re-render updated (income) record (updatedIncomeRecords)
          setAllUserIncomeRecords(updatedIncomeRecord);

          //stringifies and saves updated array (updatedIncomeRecord) permanently in browser's localStorage key named "allUserIncomeRecords" until removed
          localStorage.setItem(
            "allUserIncomeRecords",
            JSON.stringify(updatedIncomeRecord),
          );
        } 
        //category is expense
        else {
          //copies existing expense records from allUserExpenseRecords and stores it in updatedExpenseRecord, then add new record entered by user (newRecord) at end of updatedExpenseRecord
          const updatedExpenseRecord = [...allUserExpenseRecords, newRecord];

          //updates react state using setAllUserExpenseRecords so UI can re-render updated expense record (updatedExpenseRecords)
          setAllUserExpenseRecords(updatedExpenseRecord);

          //stringifies and saves updated array (updatedExpenseRecords) permanently in browser's localStorage key named "allUserExpenseRecords" until removed
          localStorage.setItem(
            "allUserExpenseRecords",
            JSON.stringify(updatedExpenseRecord),
          );
        }

        // when the add button is clicked, it shows main page (income page),and hides overlay
        setIsOverlayOpen(!isOverlayOpen);
      }

  function handleEditSubmitButton() {

    const oldCategory = selectedRecord?.category;

        const newEditedRecord = {
          id: selectedRecord?.id,
          category: editCategory,
          title: editTitle,
          description: editDescription || "-",
          amount: editAmount,
          date: editDate,
        };
        
        const updatedRecords = allRecords.map((record)=>{
          if (newEditedRecord.id === record.id) {
            return newEditedRecord;
          }
          return record;
        })

        setAllRecords(updatedRecords);

        localStorage.setItem("allRecords",JSON.stringify(updatedRecords));

        //handle and update allUserIncomeRecord if category is Income
        if (oldCategory === newEditedRecord.category && oldCategory === "Income") {
          const updatedIncomeRecords = allUserIncomeRecords.map((incomeRecord)=>{
            if (incomeRecord.id === newEditedRecord.id) {
              return newEditedRecord;
            }

            return incomeRecord;
          })

          setAllUserIncomeRecords(updatedIncomeRecords);

          localStorage.setItem("allUserIncomeRecords",JSON.stringify(updatedIncomeRecords));
        }

        //handle and update allUserExpenseRecord if category is Expense
        if (oldCategory === newEditedRecord.category  && oldCategory === "Expense") {
          const updatedExpenseRecords = allUserExpenseRecords.map((expenseRecord)=>{
            if (expenseRecord.id === newEditedRecord.id) {
              return newEditedRecord;
            }

            return expenseRecord;
          })

          setAllUserExpenseRecords(updatedExpenseRecords);

          localStorage.setItem("allUserExpenseRecords",JSON.stringify(updatedExpenseRecords));
        }

        //if category is changed from expense to income
        if (oldCategory !== newEditedRecord.category  && newEditedRecord.category === "Income") {

          //remove the element from expense bcoz it is converted into Income
          const updatedExpenseRecords = allUserExpenseRecords.filter((expenseRecord)=>{
            return expenseRecord.id !== newEditedRecord.id;
          })
          setAllUserExpenseRecords(updatedExpenseRecords);
          localStorage.setItem("allUserExpenseRecords",JSON.stringify(updatedExpenseRecords));

          //add the element into incomeRecord
          const updatedIncomeRecords = [...allUserIncomeRecords, newEditedRecord];
          
          setAllUserIncomeRecords(updatedIncomeRecords);
          localStorage.setItem("allUserIncomeRecords",JSON.stringify(updatedIncomeRecords));
        }

        //if category is changed from income to expense
        if (oldCategory !== newEditedRecord.category  && newEditedRecord.category === "Expense") {

          //remove the element from expense bcoz it is converted into Income
          const updatedIncomeRecords = allUserIncomeRecords.filter((incomeRecord)=>{
            return incomeRecord.id !== newEditedRecord.id
          })
          setAllUserIncomeRecords(updatedIncomeRecords);
          localStorage.setItem("allUserIncomeRecords",JSON.stringify(updatedIncomeRecords));

          //add the element into incomeRecord
          const updatedExpenseRecords = [...allUserExpenseRecords, newEditedRecord];
          
          setAllUserExpenseRecords(updatedExpenseRecords);
          localStorage.setItem("allUserExpenseRecords",JSON.stringify(updatedExpenseRecords));
        }

      setIsOverlayOpen(!isOverlayOpen);
    }

    function handleSubmit(event) {
      event.preventDefault();
      isAddClicked ? handleAddSubmitButton() : handleEditSubmitButton();
      }

  return (
    <div className=" w-screen h-screen flex flex-col justify-center items-center">
      {/* main div containing everything : inner divs */}

      <form onSubmit={handleSubmit} className="relative flex flex-col items-center text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl gap-2 md:gap-3  border-2 border-blue-900 rounded-2xl bg-blue-50 m-2 py-5">
        <h1 className="font-bold text-blue-950 text-xl md:text-3xl px-3">
          {isAddClicked ? "Add new" : "Update"} transaction
        </h1>

        <div className="px-3">
          <div className="flex gap-2 items-center justify-between m-1">
            <label className="font-bold text-blue-950">Category:</label>

            <div className="flex justify-between w-[216px] md:w-[312px]">
              <div className="flex gap-1">

                <input
                type="radio"
                name="category"
                id="income"
                value="Income"
                checked= {isAddClicked? (category == "Income") : (editCategory == "Income")}
                onChange={isAddClicked? (handleCategoryChange) : (handleEditCategoryChange)}
              />
                <label htmlFor="income">Income</label>
              </div>

              <div className="flex gap-1">

                <input
                type="radio"
                name="category"
                id="expense"
                value="Expense"
                checked= {isAddClicked? (category == "Expense") : (editCategory == "Expense")}
                onChange={isAddClicked? (handleCategoryChange) : (handleEditCategoryChange)}
              />
                <label htmlFor="expense">Expense</label>
              </div>
            </div>
          </div>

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
                className="text-center border-2 bg-blue-50 rounded-sm md:text-xl"
                value={isAddClicked? (amount) : (editAmount)}
                onChange={isAddClicked? (handleAmountChange) : (handleEditAmountChange)}
                min={1}
                required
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
              {isAddClicked ? "Add" : "Update"} Transaction
            </button>
          ) : (
            <button
              type="submit"
              className="rounded-xl px-2 bg-blue-900 text-white text-base my-2 md:text-xl border-2 border-black"
            >
              {isAddClicked ? "Add" : "Update"} Transaction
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

export default AddUpdateTransaction;
