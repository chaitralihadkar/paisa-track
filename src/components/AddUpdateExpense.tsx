import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

const AddUpdateExpense = ({
  isOverlayOpen,
  setIsOverlayOpen,
  isAddClicked,
  setAllUserExpenseRecords,
  allUserExpenseRecords,
  selectedExpenseRecord,
}) => {
  const [emptyInputFieldsMessage, setEmptyInputFieldMessage] = useState<string>(
    "All fields are required",
  );
  const [anyEmptyInputFields, setAnyEmptyInputFields] =
    useState<boolean>(false);

  //for add section
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [amount, setAmount] = useState<number>();
  const [date, setDate] = useState<string>("");

  //for edit section
  const [editTitle, setEditTitle] = useState<any>(
    isAddClicked ? null : selectedExpenseRecord.title,
  );
  const [editDescription, setEditDescription] = useState<any>(
    isAddClicked ? null : selectedExpenseRecord.description,
  );
  const [editAmount, setEditAmount] = useState<any>(
    isAddClicked ? null : selectedExpenseRecord.amount,
  );
  const [editDate, setEditDate] = useState<any>(
    isAddClicked ? null : selectedExpenseRecord.date,
  );

  const handleTitleChange = (event: any) => {
    setTitle(event.target.value);
    setAnyEmptyInputFields(false);
  };
  const handleDescriptionChange = (event: any) => {
    setDescription(event.target.value);
    setAnyEmptyInputFields(false);
  };
  const handleAmountChange = (event: any) => {
    setAmount(event.target.value);
    setAnyEmptyInputFields(false);
  };
  const handleDateChange = (event: any) => {
    setDate(event.target.value);
    setAnyEmptyInputFields(false);
  };

  const handleEditTitleChange = (event: any) => {
    setEditTitle(event.target.value);
    setAnyEmptyInputFields(false);
  };

  const handleEditDescriptionChange = (event: any) => {
    setEditDescription(event.target.value);
    setAnyEmptyInputFields(false);
  };

  const handleEditAmountChange = (event: any) => {
    setEditAmount(event.target.value);
    setAnyEmptyInputFields(false);
  };

  const handleEditDateChange = (event: any) => {
    setEditDate(event.target.value);
    setAnyEmptyInputFields(false);
  };

  function handleAddSubmitButton() {
    //if any input field is empty
    if (
      title === "" ||
      description === "" ||
      amount == undefined ||
      date === ""
    ) {
      setEmptyInputFieldMessage("All fields are required");
      setAnyEmptyInputFields(true);
    }
    //if all input fields are provided
    else {
      //check if amount is less than or equal to 0, and show error
      if (amount <= 0) {
        setEmptyInputFieldMessage("Amount must be greater than 0");
        setAnyEmptyInputFields(true);
      } 
      //FINALLY => when valid expense record data are provided
      else {
        //New User Expense Record : new expense record data entered by user
        const newExpenseRecord = {
          id: uuidv4(),
          category: "Expense",
          title: title,
          description: description,
          amount: amount,
          date: date,
        };

        //copies existing expense records from allUserExpenseRecords and stores it in updatedExpenseRecords
        const updatedExpenseRecords = [...allUserExpenseRecords];

        //add new expense record entered by user (newExpenseRecord) at end of updatedExpenseRecords
        updatedExpenseRecords.push(newExpenseRecord);

        //updates react state using setAllUserExpenseRecords so UI can re-render updated expense record (updatedExpenseRecords)
        setAllUserExpenseRecords(updatedExpenseRecords);

        //stringifies and saves updated array (updatedExpenseRecords) permanently in browser's localStorage key named "allUserExpenseRecords" until removed
        localStorage.setItem(
          "allUserExpenseRecords",
          JSON.stringify(updatedExpenseRecords),
        );

        //setIsOverlayOpen is false to close AddUpdateIncome component
        setIsOverlayOpen(!isOverlayOpen);
      }
    }
  }

  function handleEditSubmitButton() {
    //if any input field is empty
    if (
      editTitle === "" ||
      editDescription === "" ||
      editAmount == undefined ||
      editAmount === ""
    ) {
      setEmptyInputFieldMessage("All fields are required");
      setAnyEmptyInputFields(true);
    }
    //if all input fields are provided
    else {
      //if edited amount is less than equal to 0
      if (editAmount <= 0) {
        setEmptyInputFieldMessage("Amount must be greater than 0");
        setAnyEmptyInputFields(true);
      } 
      //if edited amount is valid (more than 0)
      else {
        const newEditExpenseRecord = {
          id: selectedExpenseRecord.id,
          category: "Expense",
          title: editTitle,
          description: editDescription,
          amount: editAmount,
          date: editDate,
        };

        allUserExpenseRecords.map((expenseRecord:any, index:number) => {
          if (selectedExpenseRecord.id == expenseRecord.id) {
            allUserExpenseRecords.splice(index, 1, newEditExpenseRecord);
          }
        });

        //copies existing expense records from allUserExpenseRecords and stores it in updatedExpenseRecords
        const updatedExpenseRecords = [...allUserExpenseRecords];

        //updates react state using setAllUserExpenseRecords so UI can re-render updated expense record (updatedExpenseRecords)
        setAllUserExpenseRecords(updatedExpenseRecords);

        //stringifies and saves updated array (updatedExpenseRecords) permanently in browser's localStorage key named "allUserExpenseRecords" until removed
        localStorage.setItem(
          "allUserExpenseRecords",
          JSON.stringify(allUserExpenseRecords),
        );

        //setIsOverlayOpen is false to close AddUpdateIncome component
        setIsOverlayOpen(!isOverlayOpen);
      }
    }
  }

  return (
    <div className=" w-screen h-screen flex flex-col justify-center items-center">
      {/* main div containing everything : inner divs */}
      <div className="relative flex flex-col items-center text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl gap-2 md:gap-3  border-2 border-blue-900 rounded-2xl bg-blue-50 m-2 py-5">
        <h1 className="font-bold text-blue-950 text-xl md:text-3xl px-3">
          {isAddClicked ? "Add" : "Update"} new expense record
        </h1>

        <div className="px-3">
          {anyEmptyInputFields && (
            <div className="w-full flex flex-col">
              <div className="text-center border-2 border-red-600 bg-red-50 text-red-600 px-2 py-1 mx-2 rounded-sm text-sm">
                {emptyInputFieldsMessage}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between m-1">
            <label htmlFor="title" className="font-bold text-blue-950">
              Title:
            </label>
            {isAddClicked ? (
              <input
                type="text"
                name="title"
                id="title"
                placeholder="title/source"
                className="text-center border-2 bg-blue-50 rounded-sm md:text-xl"
                value={title}
                onChange={handleTitleChange}
              />
            ) : (
              <input
                type="text"
                name="title"
                id="title"
                placeholder="title/source"
                className="text-center border-2 bg-blue-50 rounded-sm md:text-xl"
                value={editTitle}
                onChange={handleEditTitleChange}
              />
            )}
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 m-1.5">
            <label htmlFor="description" className="font-bold text-blue-950">
              Description:
            </label>
            {isAddClicked ? (
              <input
                type="text"
                name="description"
                id="description"
                placeholder="description"
                className="text-center border-2 bg-blue-50 rounded-sm md:text-xl"
                value={description}
                onChange={handleDescriptionChange}
              />
            ) : (
              <input
                type="text"
                name="description"
                id="description"
                placeholder="description"
                className="text-center border-2 bg-blue-50 rounded-sm md:text-xl"
                value={editDescription}
                onChange={handleEditDescriptionChange}
              />
            )}
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 m-1.5">
            <label htmlFor="amount" className="font-bold text-blue-950">
              Amount:
            </label>
            {isAddClicked ? (
              <input
                type="number"
                name="amount"
                id="amount"
                placeholder="amount"
                className="text-center border-2 bg-blue-50 rounded-sm md:text-xl"
                value={amount}
                onChange={handleAmountChange}
              />
            ) : (
              <input
                type="text"
                name="amount"
                id="amount"
                placeholder="amount"
                className="text-center border-2 bg-blue-50 rounded-sm md:text-xl"
                value={editAmount}
                onChange={handleEditAmountChange}
              />
            )}
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 m-1.5">
            <label htmlFor="date" className="font-bold text-blue-950">
              Date:
            </label>
            {isAddClicked ? (
              <input
                type="date"
                name="date"
                id="date"
                placeholder="date"
                className="w-[216px] sm:w-[252.8px] md:w-[312px] border-2 bg-blue-50 rounded-sm md:text-xl"
                value={date}
                onChange={handleDateChange}
              />
            ) : (
              <input
                type="text"
                name="date"
                id="date"
                placeholder="date"
                className="w-[216px] sm:w-[252.8px] md:w-[312px] border-2 bg-blue-50 rounded-sm md:text-xl"
                value={editDate}
                onChange={handleEditDateChange}
              />
            )}
          </div>
        </div>

        <div className="flex flex-col items-center font-bold text-blue-950">
          {isAddClicked ? (
            <button
              className="rounded-xl px-2 bg-blue-900 text-white text-base my-2 md:text-xl border-2 border-black"
              onClick={handleAddSubmitButton}
            >
              {isAddClicked ? "Add new" : "Update"} expense record
            </button>
          ) : (
            <button
              className="rounded-xl px-2 bg-blue-900 text-white text-base my-2 md:text-xl border-2 border-black"
              onClick={handleEditSubmitButton}
            >
              {isAddClicked ? "Add new" : "Update"} expense record
            </button>
          )}

          <button
            onClick={() => {
              setIsOverlayOpen(!isOverlayOpen);
            }}
            className="w-fit rounded-xl px-2 bg-red-100 border-2 border-red-600 text-red-600 text-base my-2 md:text-xl"
          >
            Cancel
          </button>
        </div>

        <button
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
      </div>
    </div>
  );
};

export default AddUpdateExpense;
