import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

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
  const [emptyInputFieldsMessage, setEmptyInputFieldMessage] = useState<string>(
    "All fields are required",
  );
  const [anyEmptyInputFields, setAnyEmptyInputFields] =
    useState<boolean>(false);

  //for add section
  const [category, setCategory] = useState<string>("Income");
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [amount, setAmount] = useState<number>();
  const [date, setDate] = useState<string>("");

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
    setAnyEmptyInputFields(false);
  };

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

  const handleEditCategoryChange = (event: any) => {
    setEditCategory(event.target.value);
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
      //FINALLY => when valid income record data are provided
      else {
        //New Record : new record data entered by user
        const newRecord = {
          id: uuidv4(),
          category,
          title,
          description,
          amount,
          date,
        };

        //copies existing income records from allRecords and stores it in updatedRecords add new record entered by user (newRecord) at end of updatedRecord
        const updatedRecord = [...allRecords, newRecord];

        //updates react state using setAllRecords so UI can re-render updated expense record (updatedRecord)
        setAllRecords(updatedRecord);

        console.log(allRecords);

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
        const newEditedRecord = {
          id: selectedRecord.id,
          category: editCategory,
          title: editTitle,
          description: editDescription,
          amount: editAmount,
          date: editDate,
        };

        // console.log(newEditedRecord);

        allUserIncomeRecords.map((incomeRecord, index)=>{
          if (incomeRecord.id == newEditedRecord.id  && newEditedRecord.category == "Income") {
            allUserIncomeRecords.splice(index, 1, newEditedRecord);
          }


          if (incomeRecord.id == newEditedRecord.id  && newEditedRecord.category == "Expense") {
            allUserIncomeRecords.splice(index, 1);

            const updatedExpenseRecords = [...allUserExpenseRecords, newEditedRecord];

            // console.log("updatedExpenseRecords:",updatedExpenseRecords);

            setAllUserExpenseRecords(updatedExpenseRecords);

            // console.log("allUserExpenseRecords:",allUserExpenseRecords);

            localStorage.setItem("allUserExpenseRecords",JSON.stringify(updatedExpenseRecords));
          }
        })

        const updatedIncomeRecords = [...allUserIncomeRecords];

        setAllUserIncomeRecords(updatedIncomeRecords);

        localStorage.setItem("allUserIncomeRecords",JSON.stringify(updatedIncomeRecords));



        allUserExpenseRecords.map((expenseRecord, index)=>{
          if (expenseRecord.id == newEditedRecord.id && expenseRecord.category == "Expense") {
            allUserExpenseRecords.splice(index, 1, newEditedRecord);
          }

          if (expenseRecord.id == newEditedRecord.id && expenseRecord.category == "Income") {
            allUserExpenseRecords.splice(index, 1);

            const updatedIncomeRecords = [...allUserIncomeRecords, newEditedRecord];

            setAllUserIncomeRecords(updatedIncomeRecords);

            localStorage.setItem("allUserIncomeRecords",JSON.stringify(updatedIncomeRecords));
          }
        })

        const updatedExpenseRecords = [...allUserExpenseRecords];

        setAllUserExpenseRecords(updatedExpenseRecords);

        localStorage.setItem("allUserExpenseRecords", JSON.stringify(updatedExpenseRecords));
      }

      setIsOverlayOpen(!isOverlayOpen);
    }
  }

  return (
    <div className=" w-screen h-screen flex flex-col justify-center items-center">
      {/* main div containing everything : inner divs */}

      <div className="relative flex flex-col items-center text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl gap-2 md:gap-3  border-2 border-blue-900 rounded-2xl bg-blue-50 m-2 py-5">
        <h1 className="font-bold text-blue-950 text-xl md:text-3xl px-3">
          {isAddClicked ? "Add new" : "Update"} transaction
        </h1>

        {anyEmptyInputFields && (
          <div className="w-full flex flex-col">
            <div className="text-center border-2 border-red-600 bg-red-50 text-red-600 px-2 py-1 mx-2 rounded-sm text-sm">
              {emptyInputFieldsMessage}
            </div>
          </div>
        )}

        <div className="px-3">
          <div className="flex gap-2 items-center justify-between m-1">
            <label className="font-bold text-blue-950">Category:</label>

            <div className="flex justify-between w-[216px] md:w-[312px]">
              <div className="flex gap-1">
                {isAddClicked ? (
                  <input
                    type="radio"
                    name="category"
                    id="income"
                    value="Income"
                    checked={category == "Income"}
                    onChange={handleCategoryChange}
                  />
                ) : (
                  <input
                    type="radio"
                    name="category"
                    id="income"
                    value="Income"
                    checked={editCategory == "Income"}
                    onChange={handleEditCategoryChange}
                  />
                )}
                <label htmlFor="income">Income</label>
              </div>

              <div className="flex gap-1">
                {isAddClicked ? (
                  <input
                    type="radio"
                    name="category"
                    id="expense"
                    value="Expense"
                    checked={category == "Expense"}
                    onChange={handleCategoryChange}
                  />
                ) : (
                  <input
                    type="radio"
                    name="category"
                    id="expense"
                    value="Expense"
                    checked={editCategory == "Expense"}
                    onChange={handleEditCategoryChange}
                  />
                )}
                <label htmlFor="expense">Expense</label>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between m-1">
            <label htmlFor="title" className="font-bold text-blue-950">
              Title:
            </label>
            {isAddClicked ? (
              <input
                type="text"
                name="title"
                id="title"
                placeholder="title"
                className="text-center border-2 bg-blue-50 rounded-sm md:text-xl"
                value={title}
                onChange={handleTitleChange}
              />
            ) : (
              <input
                type="text"
                name="title"
                id="title"
                placeholder="title"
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
                type="number"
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
                className="w-[216px] sm:w-[252.8px] md:w-[312px] border-2 bg-blue-50 rounded-sm md:text-xl"
                value={date}
                onChange={handleDateChange}
              />
            ) : (
              <input
                type="date"
                name="date"
                id="date"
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
              onClick={() => handleAddSubmitButton()}
              className="rounded-xl px-2 bg-blue-900 text-white text-base my-2 md:text-xl border-2 border-black"
            >
              {isAddClicked ? "Add" : "Update"} Transaction
            </button>
          ) : (
            <button
              onClick={() => handleEditSubmitButton()}
              className="rounded-xl px-2 bg-blue-900 text-white text-base my-2 md:text-xl border-2 border-black"
            >
              {isAddClicked ? "Add" : "Update"} Transaction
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
            setIsOverlayOpen(!isOverlayOpen);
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

export default AddUpdateTransaction;
